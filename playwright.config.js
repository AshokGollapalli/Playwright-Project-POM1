// @ts-check
const { devices } = require('@playwright/test');

const config = {
  testDir: './tests',
timeout: 30 * 1000,
expect: { 
  timeout: 5000 
},
  reporter: 'html',
  use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'only-on-failure',
    //video: 'retain-on-failure',
    //trace: 'retain-on-failure',
   // viewport: { width: 1280, height: 720 }
         
  },

};
module.exports = config
