import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const publicDir = path.resolve(__dirname, 'public')

function findFirstExisting(candidates) {
  for (const filename of candidates) {
    const fullPath = path.join(publicDir, filename)
    if (fs.existsSync(fullPath)) {
      return `/${filename}`
    }
  }
  return null
}

const avatarUrl = findFirstExisting(['keerthi-neon-avatar.png'])
const resumeUrl = findFirstExisting([
  'resume.pdf',
  'Keerthi_Vankela_Resume.pdf',
  'keerthi-vankela-resume.pdf',
  'keerthi-resume.pdf',
])
const medeaseScreenshotUrl = findFirstExisting([
  'medease-preview.png',
  'medease-preview.jpg',
  'medease-preview.jpeg',
  'medease-preview.webp',
  'medease-screenshot.png',
  'medease-screenshot.jpg',
  'medease.png',
  'medease.jpg',
])

// Configured with base '/' for GitHub Pages user site: https://vankelakeerthi03.github.io/
export default defineConfig({
  base: '/',
  plugins: [react()],
  define: {
    __AVATAR_URL__: JSON.stringify(avatarUrl),
    __RESUME_URL__: JSON.stringify(resumeUrl),
    __MEDEASE_SCREENSHOT_URL__: JSON.stringify(medeaseScreenshotUrl),
  },
})
