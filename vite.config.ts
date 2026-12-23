import {fileURLToPath, URL} from 'node:url';

import {defineConfig, loadEnv} from 'vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';

// https://vitejs.dev/config/
export default defineConfig(({mode}) => {
  // NEWS_API_KEY không có tiền tố VITE_ nên không bao giờ bị đưa vào bundle.
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [vue(), vueJsx()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      // Dev: giả lập Pages Function /api/[url], gắn khoá ở phía server.
      proxy: {
        '/api': {
          target: 'https://newsapi.org',
          changeOrigin: true,
          rewrite: (path) => '/v2/' + decodeURIComponent(path.replace(/^\/api\//, '')),
          headers: {'X-Api-Key': env.NEWS_API_KEY ?? ''},
        },
      },
    },
  };
});
