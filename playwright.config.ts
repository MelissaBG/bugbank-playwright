import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  // Roda os testes em paralelo (mais rápido). 
  fullyParallel: true,


  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  // Relatório em HTML, abre automaticamente após rodar 
  reporter: [
  ['html'],
  ['allure-playwright'],
],

  use: {
    // URL base do BugBank — assim nos testes usamos apenas page.goto('/')
    baseURL: 'https://bugbank.netlify.app',

    // Tira screenshot ao final de TODO teste 

    screenshot: 'on',

    // Vídeo e trace continuam só em falha
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});