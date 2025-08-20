class DashboardPage {
  navigateToPIM() {
    cy.get('span').contains('PIM').click()
  }

  logout() {
    cy.get('.oxd-userdropdown-tab').click()
    cy.contains('Logout').click()
  }
}

export default new DashboardPage()
