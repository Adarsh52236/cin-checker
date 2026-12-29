import http from 'node:http';

const PORT = Number(process.env.PORT || 3001);

const server = http.createServer((req, res) => {
  const url = new URL(req.url ?? '/', `http://localhost:${PORT}`);
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'GET' && url.pathname === '/api/health') {
    res.writeHead(200);
    res.end(
      JSON.stringify({
        status: 'ok',
        service: 'cin-checker-local-server',
        timestamp: new Date().toISOString(),
      })
    );
    return;
  }

  if (req.method === 'GET' && url.pathname.startsWith('/api/cin/')) {
    const cin = decodeURIComponent(url.pathname.replace('/api/cin/', '')).trim().toUpperCase();
    res.writeHead(501);
    res.end(
      JSON.stringify({
        error: 'Not implemented yet',
        cin,
        message: 'Live MCA lookup will be wired in the foundational phase.',
      })
    );
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Route not found' }));
});

server.listen(PORT, () => {
  console.log(`Local Node.js API server listening on http://localhost:${PORT}`);
});
