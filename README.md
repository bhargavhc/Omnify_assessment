# Amazon Test Automation with Cypress

This project automates employee management scenarios for OrangeHRM using Cypress.

## Project Structure

```
cypress.config.js
package.json
README.md
cypress/
  downloads/
  e2e/
    employee.cy.js
  pages/
    dashboardPage.js
    loginPage.js
    pimPage.js
  support/
    commands.js
    e2e.js
```

## Prerequisites

- Node.js (v14 or above)
- npm

## Setup

1. Install dependencies:
   ```sh
   npm install
   ```

2. Run Cypress tests:
   ```sh
   npx cypress open
   ```
   or
   ```sh
   npx cypress run
   ```

## Test Scenario

- Logs into OrangeHRM demo site.
- Adds 3-4 employees.
- Verifies each employee in the Employee List.
- Logs out after tests.

## File Overview

- [`cypress/e2e/employee.cy.js`](cypress/e2e/employee.cy.js): Main test file.
- [`cypress/pages/loginPage.js`](cypress/pages/loginPage.js): Login page object.
- [`cypress/pages/dashboardPage.js`](cypress/pages/dashboardPage.js): Dashboard page object.
- [`cypress/pages/pimPage.js`](cypress/pages/pimPage.js): PIM page object.
- [`cypress/support/e2e.js`](cypress/support/e2e.js): Cypress support file.

## Customization

- Update employee data in [`employee.cy.js`](cypress/e2e/employee.cy.js) as needed.
- Change base URL in [`cypress.config.js`](cypress.config.js) for different environments.

## License

ISC

