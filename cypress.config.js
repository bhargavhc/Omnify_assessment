const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.amazon.in", 
    setupNodeEvents(on, config) {
    },
  },
});
