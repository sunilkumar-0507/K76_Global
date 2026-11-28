// Sends contact-form enquiries by email via Web3Forms (https://web3forms.com).
// The access key is set in .env as VITE_WEB3FORMS_KEY. It is designed to be
// public (it only lets people send mail *to* your inbox), so it is safe in
// client-side code.

const ENDPOINT = 'https://api.web3forms.com/submit'

export async function sendEnquiry(values, { botcheck = false } = {}) {
  const key = import.meta.env.VITE_WEB3FORMS_KEY
  if (!key) {
    throw new Error('Email is not configured yet (missing VITE_WEB3FORMS_KEY).')
  }

  const payload = {
    access_key: key,
    subject: `New enquiry from ${values.name}${values.company ? ` (${values.company})` : ''} — K76 Global`,
    from_name: 'K76 Global Website',
    replyto: values.email,
    botcheck,
    'Full Name': values.name,
    'Business Email': values.email,
    'Company Name': values.company || '—',
    Country: values.country,
    'Website URL': values.website || '—',
    'Interested In': values.interest,
    'Estimated Budget': values.budget || 'Not specified',
    'Project Description': values.description,
  }

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.success) {
    throw new Error(data.message || `Request failed (${res.status})`)
  }
  return data
}
