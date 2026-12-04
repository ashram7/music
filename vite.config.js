import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' 로 설정하면 저장소 이름과 상관없이 GitHub Pages 하위 경로(/repo-name/)에서 동작합니다.
export default defineConfig({
  plugins: [react()],
  base: './',
})
