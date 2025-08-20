import LoginPage from '../pages/loginPage'
import DashboardPage from '../pages/dashboardPage'
import PimPage from '../pages/pimPage'

describe('OrangeHRM Employee Management', () => {
  before(() => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    LoginPage.login('Admin', 'admin123')
  })

  it('Add 3-4 Employees and Verify in Employee List', () => {
    DashboardPage.navigateToPIM()

    const employees = [
      { firstName: "Testabc", lastName: "A" },
      { firstName: "Testdef", lastName: "B" },
      { firstName: "Testhij", lastName: "C" },
      { firstName: "Testklm", lastName: "D" }
    ]

    employees.forEach(emp => {
      PimPage.addEmployee(emp.firstName, emp.lastName)
      cy.wait(6000)
      DashboardPage.navigateToPIM() 
    })

    employees.forEach(emp => {
      PimPage.verifyEmployee(emp.firstName)
    })
  })

  after(() => {
    DashboardPage.logout()
  })
})
