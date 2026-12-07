import 'dotenv/config';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { handleContactRequest } from './server/contactMailer.js';

function contactMailerMiddleware() {
  const middleware = (req, res, next) => {
    const pathname = req.url?.split('?')[0];
    if (pathname !== '/api/contact') {
      return next();
    }
    handleContactRequest(req, res).catch(next);
  };

  return {
    name: 'contact-mailer-api',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

export default defineConfig({
  plugins: [react(), contactMailerMiddleware()],
  assetsInclude: ['**/*.PNG'],
});
