# CloudOps360 frontend

    npm install
    npm run dev      # http://localhost:5173, proxies /api to Flask on :5000

## Connecting to Flask
Edit `src/api/endpoints.js` so each key points at your real route. Responses may be a bare
array/object or wrapped (`{ "resources": [...] }`); adapt shapes in `src/api/client.js` if needed.
Expected shapes are documented in `src/data/demo.js`, which is also the fallback.
Any section whose request fails shows a **Demo data** tag. Nothing is presented as live AWS data.

## Structure
- `src/api` – fetch layer (no UI code)
- `src/hooks` – data loading / refresh
- `src/components` – Sidebar, Header, cards, charts, table
- `src/pages` – one file per nav item
- `src/styles` – theme tokens + component styles
