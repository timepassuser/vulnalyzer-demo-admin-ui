# vulnalyzer-demo-admin-ui

Demo-only vulnerable npm repository for scanner demonstrations.

This project intentionally pins old versions of:

- `react-query@3.13.0`
- `axios@0.21.1`
- `minimist@0.0.8`

The app is a tiny React admin UI and includes an unsafe config generation script. It exists only as a target for vulnerability scanning and secure-code demos.

## Demo commands

```bash
npm install
npm run generate-config -- --apiBase=http://localhost:3000 --theme=dark
npm start
```
