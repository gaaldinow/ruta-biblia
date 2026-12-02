module.exports = (req, res) => { const c = (req.headers['x-vercel-ip-country'] || '').toUpperCase(); res.setHeader('Cache-Control', 'no-store'); res.status(200).json({ country: c || null }); };
