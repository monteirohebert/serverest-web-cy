describe('Feature: Realizar login', () => {
  it('Scenario: fazer login com sucesso', () => {
    
    // Prompt step 1: Dado que acesso a url "https://front.serverest.dev/login"
    cy.visit("https://front.serverest.dev/login");

    // Prompt step 2: Quando insiro usuário "fulano@qa.com" no campo "email"
    cy.get("[data-testid=\"email\"]").type("fulano@qa.com")

    // Prompt step 3: E campo "senha" digito "teste"
    cy.get("[data-testid=\"senha\"]").type("teste")

    // Prompt step 4: E clicar no botão "Entrar"
    cy.contains(/^\s*Entrar\s*$/).click()

    // Prompt step 5: Então devo ser redirecionado para a página inicial
    cy.url().should("include", "/home")
  })
})