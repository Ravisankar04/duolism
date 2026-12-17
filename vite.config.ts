import 'dotenv/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import contactHandler from './api/contact.js';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        writeBundle(output): void {
          if (!output.dir) return;
          const distDir = path.resolve(__dirname, output.dir);
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Multi-page dev routing middleware to correctly serve clean URLs without trailing slashes
      {
        name: 'multi-page-routing',
        configureServer(server) {
          server.middlewares.use('/api/contact', (req, res) => {
            let raw = '';
            req.on('data', (chunk) => {
              raw += chunk;
            });
            req.on('end', async () => {
              const expressLikeRes = {
                statusCode: 200,
                status(code: number) {
                  this.statusCode = code;
                  return this;
                },
                json(payload: unknown) {
                  res.statusCode = this.statusCode;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify(payload));
                  return this;
                },
              };
              await contactHandler({method: req.method, body: raw}, expressLikeRes);
            });
          });
          server.middlewares.use((req, res, next) => {
            const url = req.url ? req.url.split('?')[0] : '';
            if (url === '/contact' || url === '/contact/') {
              req.url = '/contact/index.html' + (req.url && req.url.includes('?') ? '?' + req.url.split('?')[1] : '');
            } else if (url === '/provide' || url === '/provide/') {
              req.url = '/provide/index.html' + (req.url && req.url.includes('?') ? '?' + req.url.split('?')[1] : '');
            } else if (url === '/feed-audit' || url === '/feed-audit/') {
              req.url = '/feed-audit/index.html' + (req.url && req.url.includes('?') ? '?' + req.url.split('?')[1] : '');
            } else if (url === '/how-it-works' || url === '/how-it-works/') {
              req.url = '/how-it-works/index.html' + (req.url && req.url.includes('?') ? '?' + req.url.split('?')[1] : '');
            }
            next();
          });
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          howItWorks: path.resolve(__dirname, 'how-it-works/index.html'),
          provide: path.resolve(__dirname, 'provide/index.html'),
          contact: path.resolve(__dirname, 'contact/index.html'),
          feedAudit: path.resolve(__dirname, 'feed-audit/index.html'),
          privacy: path.resolve(__dirname, 'privacy.html'),
          terms: path.resolve(__dirname, 'terms.html'),
        },
        external: ['three', /^three\/addons\//],
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
