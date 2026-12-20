const http = require('http');
const app = require('./index');

function request(server, method, path, body) {
  return new Promise((resolve, reject) => {
    const address = server.address();
    const payload = body ? JSON.stringify(body) : null;
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: address.port,
        path,
        method,
        headers: payload
          ? {
              'Content-Type': 'application/json',
              'Content-Length': Buffer.byteLength(payload),
            }
          : {},
      },
      (res) => {
        let raw = '';
        res.on('data', (chunk) => {
          raw += chunk;
        });
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, data: JSON.parse(raw) });
          } catch {
            resolve({ status: res.statusCode, data: raw });
          }
        });
      }
    );
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function run() {
  const server = await new Promise((resolve) => {
    const srv = app.listen(0, '127.0.0.1', () => resolve(srv));
  });
  try {
    const health = await request(server, 'GET', '/api/health');
    if (health.status !== 200 || health.data.status !== 'ok') {
      throw new Error(`Unexpected /api/health response: ${JSON.stringify(health)}`);
    }

    const badValidation = await request(server, 'POST', '/api/contact', {
      fullName: 'A',
      email: 'invalid-email',
      subject: 'Hi',
      message: 'Short',
    });
    if (badValidation.status !== 400 || badValidation.data.success !== false) {
      throw new Error(`Expected 400 validation failure, got: ${JSON.stringify(badValidation)}`);
    }

    const unconfiguredSend = await request(server, 'POST', '/api/contact', {
      fullName: 'Farhat Test',
      email: 'visitor@example.com',
      subject: 'Project Inquiry',
      message: 'Hello Farhat, testing real server validation and SMTP status handling.',
    });
    if (
      !process.env.GMAIL_APP_PASSWORD &&
      (unconfiguredSend.status !== 503 || unconfiguredSend.data.success !== false)
    ) {
      throw new Error(
        `Expected 503 when GMAIL_APP_PASSWORD is unset (never fake success), got: ${JSON.stringify(
          unconfiguredSend
        )}`
      );
    }

    console.log('Contact API verification passed:', {
      health: health.data,
      validationStatus: badValidation.status,
      unconfiguredSmtpStatus: unconfiguredSend.status,
    });
  } finally {
    server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
