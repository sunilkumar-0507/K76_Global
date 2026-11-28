import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { geoEquirectangular, geoPath, geoGraticule10 } from 'd3-geo'
import { feature } from 'topojson-client'

const DEG = Math.PI / 180
const CYAN = new THREE.Color('#e11d2e')
const GOLD = new THREE.Color('#e8eaee')

// lat/lon → point on unit sphere, matching three.js SphereGeometry UVs
const toVec = (lat, lon, r = 1) =>
  new THREE.Vector3(
    r * Math.cos(lat * DEG) * Math.cos(lon * DEG),
    r * Math.sin(lat * DEG),
    -r * Math.cos(lat * DEG) * Math.sin(lon * DEG),
  )

/* ---------- Shared land data (loaded once, used by every globe) ---------- */
let landPromise
function loadLand() {
  if (!landPromise) {
    landPromise = import('world-atlas/land-50m.json').then((mod) => {
      const topo = mod.default || mod
      const land = feature(topo, topo.objects.land)

      // Colour texture: graphite ocean, gunmetal continents, red coastlines
      const W = 4096
      const H = 2048
      const tex = document.createElement('canvas')
      tex.width = W
      tex.height = H
      const ctx = tex.getContext('2d')
      const path = geoPath(geoEquirectangular().scale(W / (2 * Math.PI)).translate([W / 2, H / 2]), ctx)

      const ocean = ctx.createLinearGradient(0, 0, 0, H)
      ocean.addColorStop(0, '#141416')
      ocean.addColorStop(0.5, '#080809')
      ocean.addColorStop(1, '#141416')
      ctx.fillStyle = ocean
      ctx.fillRect(0, 0, W, H)

      ctx.beginPath()
      path(geoGraticule10())
      ctx.strokeStyle = 'rgba(225, 29, 46,0.10)'
      ctx.lineWidth = 1.4
      ctx.stroke()

      ctx.beginPath()
      path(land)
      ctx.fillStyle = '#2a2b30'
      ctx.fill()
      ctx.shadowColor = 'rgba(225, 29, 46,0.9)'
      ctx.shadowBlur = 10
      ctx.strokeStyle = 'rgba(255,90,102,0.75)'
      ctx.lineWidth = 2.4
      ctx.stroke()

      // Low-res land mask for placing surface dots
      const mw = 1440
      const mh = 720
      const mask = document.createElement('canvas')
      mask.width = mw
      mask.height = mh
      const mctx = mask.getContext('2d', { willReadFrequently: true })
      mctx.beginPath()
      geoPath(geoEquirectangular().scale(mw / (2 * Math.PI)).translate([mw / 2, mh / 2]), mctx)(land)
      mctx.fillStyle = '#fff'
      mctx.fill()
      const data = mctx.getImageData(0, 0, mw, mh).data
      const isLand = (lat, lon) => {
        const x = Math.min(mw - 1, Math.floor(((lon + 180) / 360) * mw))
        const y = Math.min(mh - 1, Math.floor(((90 - lat) / 180) * mh))
        return data[(y * mw + x) * 4] > 128
      }

      const dots = []
      const n = 60000
      const golden = Math.PI * (3 - Math.sqrt(5))
      for (let i = 0; i < n; i++) {
        const y = 1 - (i / (n - 1)) * 2
        const r = Math.sqrt(1 - y * y)
        const th = golden * i
        const x = Math.cos(th) * r
        const z = Math.sin(th) * r
        const lat = Math.asin(y) / DEG
        const lon = Math.atan2(-z, x) / DEG
        if (isLand(lat, lon)) dots.push(x * 1.004, y * 1.004, z * 1.004)
      }

      return { tex, dots: new Float32Array(dots) }
    })
  }
  return landPromise
}

function dotSprite() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  grd.addColorStop(0, 'rgba(255,255,255,1)')
  grd.addColorStop(0.4, 'rgba(255,255,255,0.9)')
  grd.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grd
  g.fillRect(0, 0, 64, 64)
  return new THREE.CanvasTexture(c)
}

function labelSprite(text) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 96
  const g = c.getContext('2d')
  g.font = '500 38px "IBM Plex Mono", monospace'
  g.textBaseline = 'middle'
  const w = g.measureText(text).width + 56
  g.fillStyle = 'rgba(8,8,9,0.78)'
  g.strokeStyle = 'rgba(214, 217, 224,0.6)'
  g.lineWidth = 3
  g.beginPath()
  g.roundRect(4, 14, w, 68, 34)
  g.fill()
  g.stroke()
  g.fillStyle = '#f3f3f4'
  g.fillText(text, 32, 50)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false })
  const s = new THREE.Sprite(mat)
  s.scale.set(0.42, 0.42 * (96 / 512), 1)
  s.center.set(0, 0.5)
  return s
}

const arcVert = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`
const arcFrag = /* glsl */ `
  uniform float uTime; uniform float uOffset; uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    float head = fract(uTime * 0.18 + uOffset) * 1.6 - 0.2;
    float d = head - vUv.x;
    float trail = step(0.0, d) * smoothstep(0.5, 0.0, d);
    float a = 0.06 + trail * 0.9;
    gl_FragColor = vec4(uColor * (1.0 + trail), a);
  }
`
const fresnelVert = /* glsl */ `
  varying vec3 vN; varying vec3 vV;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`
const rimFrag = /* glsl */ `
  uniform vec3 uColor; varying vec3 vN; varying vec3 vV;
  void main() {
    float f = pow(1.0 - max(dot(vN, vV), 0.0), 3.0);
    gl_FragColor = vec4(uColor * f * 0.9, f * 0.8);
  }
`
const haloFrag = /* glsl */ `
  uniform vec3 uColor; varying vec3 vN; varying vec3 vV;
  void main() {
    float f = clamp(-dot(vN, vV) / 0.5, 0.0, 1.0);
    f = pow(f, 3.0) * 0.6;
    gl_FragColor = vec4(uColor * f, f);
  }
`

/**
 * Real-geography WebGL Earth: continents from Natural Earth data,
 * glowing atmosphere, land dot-matrix, animated data arcs and market markers.
 */
export default function Globe({
  markers = [],
  arcs = [],
  speed = 0.06,
  tilt = 0.32,
  showLabels = false,
  startLon = 0,
  interactive = true,
  className = '',
}) {
  const mount = useRef(null)

  useEffect(() => {
    const el = mount.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let disposed = false
    let raf = null
    let visible = true

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.domElement.className = 'globe__canvas'
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)

    scene.add(new THREE.AmbientLight(0xd8d9de, 0.55))
    const sun = new THREE.DirectionalLight(0xffffff, 1.6)
    sun.position.set(-3, 2, 4)
    scene.add(sun)
    const fill = new THREE.DirectionalLight(0xb3121f, 0.6)
    fill.position.set(4, -1, -2)
    scene.add(fill)

    const root = new THREE.Group()
    root.rotation.x = tilt
    scene.add(root)
    const globe = new THREE.Group()
    root.add(globe)

    const disposables = []
    const track = (o) => (disposables.push(o), o)

    // Earth
    const earthMat = track(
      new THREE.MeshPhongMaterial({ color: 0x161618, shininess: 22, specular: new THREE.Color(0x5a5c62) }),
    )
    const earth = new THREE.Mesh(track(new THREE.SphereGeometry(1, 128, 128)), earthMat)
    globe.add(earth)

    // Inner rim light + outer atmosphere
    const sphereGeo = track(new THREE.SphereGeometry(1, 96, 96))
    const rim = new THREE.Mesh(
      sphereGeo,
      track(
        new THREE.ShaderMaterial({
          uniforms: { uColor: { value: CYAN } },
          vertexShader: fresnelVert,
          fragmentShader: rimFrag,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      ),
    )
    rim.scale.setScalar(1.002)
    root.add(rim)
    const halo = new THREE.Mesh(
      sphereGeo,
      track(
        new THREE.ShaderMaterial({
          uniforms: { uColor: { value: new THREE.Color('#ff2a3a') } },
          vertexShader: fresnelVert,
          fragmentShader: haloFrag,
          side: THREE.BackSide,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      ),
    )
    halo.scale.setScalar(1.16)
    root.add(halo)

    // Arcs between markers
    const arcMats = []
    arcs.forEach(([i, j], k) => {
      const a = toVec(markers[i].lat, markers[i].lon)
      const b = toVec(markers[j].lat, markers[j].lon)
      const ang = a.angleTo(b)
      const pts = []
      for (let t = 0; t <= 64; t++) {
        const p = a.clone().lerp(b, t / 64).normalize()
        p.multiplyScalar(1 + Math.sin((Math.PI * t) / 64) * (0.03 + ang * 0.07))
        pts.push(p)
      }
      const mat = track(
        new THREE.ShaderMaterial({
          uniforms: { uTime: { value: 0 }, uOffset: { value: (k * 0.37) % 1 }, uColor: { value: k % 3 === 0 ? GOLD : CYAN } },
          vertexShader: arcVert,
          fragmentShader: arcFrag,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      )
      arcMats.push(mat)
      globe.add(new THREE.Mesh(track(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 96, 0.0035, 6)), mat))
    })

    // Markers
    const pins = []
    const pinGeo = track(new THREE.SphereGeometry(0.014, 16, 16))
    const ringGeo = track(new THREE.RingGeometry(0.018, 0.024, 40))
    const pinMat = track(new THREE.MeshBasicMaterial({ color: GOLD }))
    markers.forEach((m, i) => {
      const v = toVec(m.lat, m.lon, 1.006)
      const pin = new THREE.Mesh(pinGeo, pinMat)
      pin.position.copy(v)
      globe.add(pin)
      const ringMat = track(
        new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, side: THREE.DoubleSide, depthWrite: false }),
      )
      const ring = new THREE.Mesh(ringGeo, ringMat)
      ring.position.copy(v)
      ring.lookAt(v.clone().multiplyScalar(2))
      globe.add(ring)
      let label = null
      if (showLabels) {
        label = labelSprite(m.label)
        label.position.copy(toVec(m.lat, m.lon, 1.05))
        track(label.material.map)
        track(label.material)
        globe.add(label)
      }
      pins.push({ ring, ringMat, label, phase: i * 0.17, local: v.clone().normalize() })
    })

    // Face the requested longitude toward the camera
    globe.rotation.y = (-90 - startLon) * DEG

    // Load real geography
    loadLand().then(({ tex, dots }) => {
      if (disposed) return
      const map = track(new THREE.CanvasTexture(tex))
      map.colorSpace = THREE.SRGBColorSpace
      map.anisotropy = renderer.capabilities.getMaxAnisotropy()
      earthMat.color.set(0xffffff)
      earthMat.map = map
      earthMat.emissive.set(0xffffff)
      earthMat.emissiveMap = map
      earthMat.emissiveIntensity = 0.35
      earthMat.needsUpdate = true

      const g = track(new THREE.BufferGeometry())
      g.setAttribute('position', new THREE.BufferAttribute(dots, 3))
      const sprite = track(dotSprite())
      const pts = new THREE.Points(
        g,
        track(
          new THREE.PointsMaterial({
            size: 0.011,
            map: sprite,
            color: 0xff8a94,
            transparent: true,
            opacity: 0.55,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        ),
      )
      globe.add(pts)
      if (reduce) render(0)
    })

    // Sizing
    const resize = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      const base = 4.3
      camera.position.set(0, 0, camera.aspect < 1 ? base / camera.aspect : base)
      camera.updateProjectionMatrix()
      if (reduce) render(0)
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    resize()

    // Pointer parallax
    const pointer = { x: 0, y: 0 }
    const onMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    if (interactive && !reduce) window.addEventListener('pointermove', onMove, { passive: true })

    const tmp = new THREE.Vector3()
    const render = (time) => {
      arcMats.forEach((m) => (m.uniforms.uTime.value = time))
      for (const p of pins) {
        const k = reduce ? 0.4 : (time * 0.7 + p.phase) % 1
        p.ring.scale.setScalar(1 + k * 2.4)
        p.ringMat.opacity = (1 - k) * 0.9
        if (p.label) {
          tmp.copy(p.local).applyQuaternion(globe.getWorldQuaternion(new THREE.Quaternion()))
          const facing = tmp.z
          p.label.material.opacity = THREE.MathUtils.smoothstep(facing, 0.15, 0.45)
        }
      }
      renderer.render(scene, camera)
    }

    const clock = new THREE.Clock()
    const loop = () => {
      if (!visible || disposed) {
        raf = null
        return
      }
      const dt = Math.min(0.05, clock.getDelta())
      globe.rotation.y += dt * speed
      root.rotation.x += (tilt + pointer.y * 0.12 - root.rotation.x) * 0.04
      root.rotation.y += (pointer.x * 0.25 - root.rotation.y) * 0.04
      render(clock.elapsedTime)
      raf = requestAnimationFrame(loop)
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !raf && !reduce) {
        clock.getDelta()
        raf = requestAnimationFrame(loop)
      }
    })
    io.observe(el)

    if (reduce) render(0)
    else raf = requestAnimationFrame(loop)

    return () => {
      disposed = true
      if (raf) cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      disposables.forEach((d) => d.dispose?.())
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [markers, arcs, speed, tilt, showLabels, startLon, interactive])

  return <div ref={mount} className={`globe ${className}`} aria-hidden="true" />
}
