import type { Handler } from '@netlify/functions'

export const handler: Handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    }
  }

  try {
    const payload = JSON.parse(event.body ?? '{}')

    // TODO: Send `payload` to your email/SaaS provider (Resend, Sendgrid, Mailgun, etc.)
    // Add rate limiting (e.g., store IP + timestamp in KV/Upstash) to throttle spam bursts.
    console.info('Contact request received', payload)

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true }),
    }
  } catch (error) {
    console.error(error)
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to submit contact form' }),
    }
  }
}
