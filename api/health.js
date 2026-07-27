module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  return res.status(200).json({
    success: true,
    message: 'PurifyPost Backend is running! íº€',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    endpoints: {
      health: '/api/health',
      testDb: '/api/test-db',
      comment: {
        add: 'POST /api/comment/add',
        list: 'GET /api/comment/list',
        moderate: 'POST /api/comment/moderate'
      },
      rewrite: 'POST /api/rewrite',
      upload: 'POST /api/upload'
    }
  });
};
