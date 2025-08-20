class PimPage {
  addEmployee(firstName, lastName) {
    cy.contains('Add Employee').click()
    cy.get('input[name="firstName"]').type(firstName)
    cy.get('input[name="lastName"]').type(lastName)
    cy.get('input.oxd-input').eq(4).clear()
    cy.contains('Save').click()
  }

  verifyEmployee(name) {
    cy.contains('Employee List').click()
    cy.wait(4000) 
    cy.get('input[placeholder="Type for hints..."]').first().clear().type(name)
    cy.get('button[type="submit"]').contains('Search').click()
    cy.contains(name).should('exist')
    cy.log('Name Verified')
  }
}

export default new PimPage()
