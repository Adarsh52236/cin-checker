import type { VercelRequest, VercelResponse } from '@vercel/node';

/**
 * Vercel serverless endpoint for live CIN lookup.
 * Foundation logic (validation, caching, upstream MCA API call) will be added next.
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const rawCin = Array.isArray(req.query.cin) ? req.query.cin[0] : req.query.cin;
  const cin = (rawCin ?? '').trim().toUpperCase();

  if (!cin) {
    return res.status(400).json({ error: 'CIN parameter is required' });
  }

  return res.status(501).json({
    error: 'Not implemented yet',
    cin,
    message: 'Live MCA lookup will be wired in the foundational phase.',
  });
}
