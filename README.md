# HortiVault Frontend

The live dashboard for HortiVault, built with HTML, CSS, JavaScript, and Vite. It polls `/api/live` every five seconds and displays the latest sensor readings, with placeholders for unavailable values.

See the [main HortiVault README](https://github.com/KrisCodeLab/hortivault-backend#readme) for the project overview and backend setup.

## Development

From this repository, install the locked dependencies and start Vite:

```bash
npm ci
npm run dev
```

Run the backend on the same machine at `127.0.0.1:8000`. The Vite dev server runs on port `5173` and proxies `/api` requests to the backend.

Run `npm run build` to generate the static site in `dist/`.

## License

[MIT](LICENSE)
