
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // 讓打包後的資源使用相對路徑
  base: './',
});
