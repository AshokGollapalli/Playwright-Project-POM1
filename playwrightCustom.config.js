// @ts-check
const { devices } = require('@playwright/test');

const config = {
  testDir: './tests',
  worker : 4,
  retries : 2,
timeout: 30 * 1000,
expect: { 
  timeout: 5000 
},
  reporter: 'html',
  projects: [
    {
      name: 'chromium',
      use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    viewport: { width: 1280, height: 720 }  
   },
    },
    {
      name: 'firefox',
      use: {
    browserName: 'firefox',
    headless: false,
    screenshot: 'off',
    trace: 'retain-on-failure',
    
   },
    },
    {
      name : 'safari',
      use: {
    browserName: 'webkit',
    headless: false,
    screenshot: 'on',
    
    }
  }
  ],
};
module.exports = config
