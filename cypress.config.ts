import { defineConfig } from "cypress";

export default defineConfig({
  allowCypressEnv: false,

  e2e: {
    baseUrl: 'https://playground.bondaracademy.com/pages/forms/layouts',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
