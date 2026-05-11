import { Elysia } from "elysia";

const PORT = process.env.PORT || 4021;
const GRANATE_URL = process.env.GRANATE_URL || "http://localhost:3000";

// Layout function with HTMX + Alpine.js
function layout(content, title = "Pomegranate") {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <link rel="stylesheet" href="https://unpkg.com/@picocss/pico@latest/css/pico.min.css">
    <script src="https://unpkg.com/htmx.org@1.9.10"></script>
    <script defer src="https://unpkg.com/alpinejs@3.x.x/dist/cdn.min.js"></script>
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
        [x-cloak] { display: none; }
        .entry-card {
            margin-bottom: 1rem;
            padding: 1rem;
            border: 1px solid #dee2e6;
            border-radius: 4px;
        }
    </style>
</head>
<body>
    <main class="container">
        ${content}
    </main>
</body>
</html>`;
}

const app = new Elysia()
  .get("/", () => {
    const content = `
        <section class="hero">
            <h1>🍎 Pomegranate</h1>
            <p>Lightweight Headless CMS with Rust backend & Bun frontend</p>
            <button class="button" hx-get="/entries" hx-target="#content" hx-swap="innerHTML">
                View Content
            </button>
            <a href="/login" class="button secondary">Login</a>
        </section>
        <div id="content"></div>
        <section x-data="{ show: false }" x-cloak>
            <button @click="show = !show" class="secondary">Toggle Info</button>
            <div x-show="show" x-transition>
                <p>This is Alpine.js interactive content!</p>
            </div>
        </section>`;
    return new Response(layout(content), {
        headers: { "Content-Type": "text/html" },
    });
  })
  .get("/entries", async () => {
    try {
      const response = await fetch(`${GRANATE_URL}/api/v1/entries`);
      if (!response.ok) throw new Error("Failed to fetch entries");
      const entries = await response.json();
      
      const content = entries.map(entry => `
        <div class="entry-card">
            <h3>${entry.slug || "Untitled"}</h3>
            <p>Status: ${entry.status || "draft"}</p>
            <p>Created: ${new Date(entry.created_at).toLocaleDateString()}</p>
        </div>
      `).join("");
      
      return new Response(content, {
        headers: { "Content-Type": "text/html" },
      });
    } catch (error) {
      return new Response(`<p>Error loading entries: ${error.message}</p>`, {
        headers: { "Content-Type": "text/html" },
      });
    }
  })
  .listen(PORT);

console.log(`🍎 Pomegranate is running at http://localhost:${PORT}`);
