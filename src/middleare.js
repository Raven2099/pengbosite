export function middleware() {
  return new Response(
    `
    <html>
      <head>
        <title>Service Temporarily Unavailable</title>
        <style>
          body {
            font-family: sans-serif;
            background: #0b0f14;
            color: white;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            text-align: center;
          }
        </style>
      </head>
      <body>
        <div>
          <h1>Service Temporarily Unavailable</h1>
          <p>This site is temporarily offline for maintenance.</p>
        </div>
      </body>
    </html>
    `,
    {
      status: 503,
      headers: {
        "Content-Type": "text/html",
      },
    }
  );
}