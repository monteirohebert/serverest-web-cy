Cypress.Commands.add('login', () => {
    cy.fixture('credencias').then(cred => {
        cy.get("[data-testid=\"email\"]").type(cred.response.email)
        cy.get("[data-testid=\"senha\"]").type(cred.response.senha)
        cy.contains('button', 'Entrar').click()
    })
})
