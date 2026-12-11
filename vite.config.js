import 'dotenv/config';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { handleContactRequest } from './server/contactMailer.js';
import { handleVisitorRequest } from './server/visitorCounter.js';

function portfolioApiMiddleware() {
  const middleware = (req, res, next) => {
    const pathname = req.url?.split('?')[0];
    if (pathname === '/api/contact') {
      handleContactRequest(req, res).catch(next);
      return;
    }
    if (pathname === '/api/visitors') {
      handleVisitorRequest(req, res).catch(next);
      return;
    }
    next();
  };

  return {
    name: 'portfolio-api',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

export default defineConfig({
  plugins: [react(), portfolioApiMiddleware()],
  assetsInclude: ['**/*.PNG'],
});
