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
        .auth-form {
            max-width: 400px;
            margin: 2rem auto;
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
            <a href="/register" class="button contrast">Register</a>
        </section>
        <div id="content"></div>`;
    return new Response(layout(content), {
        headers: { "Content-Type": "text/html" },
    });
  })
  .get("/login", () => {
    const content = `
        <section class="auth-form">
            <h2>Login</h2>
            <form x-data="{ email: '', password: '', loading: false, error: '' }"
                  @submit.prevent="loading = true; error = ''; 
                             fetch('/api/auth/login', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({email, password}) })
                             .then(r => r.json()).then(data => { 
                                if(data.access_token) { 
                                    localStorage.setItem('token', data.access_token); 
                                    window.location.href = '/dashboard'; 
                                } else { error = data.error || 'Login failed'; } 
                             })
                             .catch(e => error = 'Network error')
                             .finally(() => loading = false)">
                <label for="email">Email</label>
                <input type="email" id="email" x-model="email" required>
                
                <label for="password">Password</label>
                <input type="password" id="password" x-model="password" required>
                
                <button type="submit" :disabled="loading" x-text="loading ? 'Logging in...' : 'Login'"></button>
                
                <p x-show="error" x-text="error" style="color: red;"></p>
                <p>Don't have an account? <a href="/register">Register</a></p>
            </form>
        </section>`;
    return new Response(layout(content, "Login - Pomegranate"), {
        headers: { "Content-Type": "text/html" },
    });
  })
  .get("/register", () => {
    const content = `
        <section class="auth-form">
            <h2>Register</h2>
            <form x-data="{ email: '', password: '', name: '', loading: false, error: '' }"
                  @submit.prevent="loading = true; error = ''; 
                             fetch('/api/auth/register', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({email, password, name}) })
                             .then(r => r.json()).then(data => { 
                                if(data.access_token) { 
                                    localStorage.setItem('token', data.access_token); 
                                    window.location.href = '/dashboard'; 
                                } else { error = data.error || 'Registration failed'; } 
                             })
                             .catch(e => error = 'Network error')
                             .finally(() => loading = false)">
                <label for="name">Name (optional)</label>
                <input type="text" id="name" x-model="name">
                
                <label for="email">Email</label>
                <input type="email" id="email" x-model="email" required>
                
                <label for="password">Password</label>
                <input type="password" id="password" x-model="password" required>
                
                <button type="submit" :disabled="loading" x-text="loading ? 'Registering...' : 'Register'"></button>
                
                <p x-show="error" x-text="error" style="color: red;"></p>
                <p>Already have an account? <a href="/login">Login</a></p>
            </form>
        </section>`;
    return new Response(layout(content, "Register - Pomegranate"), {
        headers: { "Content-Type": "text/html" },
    });
  })
  .get("/dashboard", () => {
    const content = `
        <section x-data="{ token: localStorage.getItem('token'), loggedIn: false }" x-init="loggedIn = !!token">
            <div x-show="!loggedIn">
                <p>You are not logged in. <a href="/login">Login</a></p>
            </div>
            <div x-show="loggedIn">
                <h2>Dashboard</h2>
                <button @click="localStorage.removeItem('token'); window.location.href = '/'" class="secondary">Logout</button>
                <div hx-get="/entries" hx-trigger="load" hx-target="#dashboard-content"></div>
                <div id="dashboard-content"></div>
            </div>
        </section>`;
    return new Response(layout(content, "Dashboard - Pomegranate"), {
        headers: { "Content-Type": "text/html" },
    });
  })
  .post("/api/auth/login", async (request) => {
    try {
      const body = await request.json();
      const response = await fetch(`${GRANATE_URL}/api/v1/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await response.json();
      return new Response(JSON.stringify(data), {
        status: response.status,
        headers: { "Content-Type": "application/json" },
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  })
  .post("/api/auth/register", async (request) => {
    try {
      const body = await request.json();
      const response = await fetch(`${GRANATE_URL}/api/v1/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await response.json();
      return new Response(JSON.stringify(data), {
        status: response.status,
        headers: { "Content-Type": "application/json" },
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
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
