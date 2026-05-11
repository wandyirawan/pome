import { Elysia } from "elysia";

const PORT = process.env.PORT || 4021;

const app = new Elysia()
  .get("/", () => {
    return new Response(
      `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pomegranate - Lightweight CMS</title>
    <link rel="stylesheet" href="https://unpkg.com/@picocss/pico@latest/css/pico.min.css">
    <style>
        :root {
            --primary: #4A90E2;
            --primary-hover: #357ABD;
            --background: #FFFFFF;
            --text: #212529;
            --muted: #6C757D;
        }
        body {
            background: var(--background);
            color: var(--text);
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }
        .hero {
            padding: 4rem 0;
            text-align: center;
        }
        .hero h1 {
            font-size: 3rem;
            font-weight: 700;
            margin-bottom: 1rem;
        }
        .hero p {
            font-size: 1.25rem;
            color: var(--muted);
            margin-bottom: 2rem;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            padding: 0 1rem;
        }
    </style>
</head>
<body>
    <main class="container">
        <section class="hero">
            <h1>🍎 Pomegranate</h1>
            <p>Lightweight Headless CMS with Rust backend & Bun frontend</p>
            <a href="/entries" class="button">View Content</a>
            <a href="/login" class="button secondary">Login</a>
        </section>
    </main>
</body>
</html>`,
      {
        headers: { "Content-Type": "text/html" },
      }
    );
  })
  .listen(PORT);

console.log(`🍎 Pomegranate is running at http://localhost:${PORT}`);
