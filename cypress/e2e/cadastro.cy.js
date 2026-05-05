describe('Feature: Realizar login', () => {
  it('Scenario: fazer login com sucesso', () => {
     // Prompt step 1: Dado que acesso a url "https://front.serverest.dev/login"
    cy.visit("https://front.serverest.dev/login");

    // Prompt step 2: Quando clicar no link "Cadastrar-se"
    cy.get("[data-testid=\"cadastrar\"]").click()

    // Prompt step 3: E  na página  Cadastro preencher o campo "nome" com "José Wayne"
    cy.get("[data-testid=\"nome\"]").type("Roxo Cor")

    // Prompt step 4: E "email" com "joze@wayne.com"
    cy.get("[data-testid=\"email\"]").type("roxo@wayne.com")

    // Prompt step 5: E "senha" com "senha123"
    cy.get("[data-testid=\"password\"]").type("senha123")

    // Prompt step 6: E selecionar a checkbox
    cy.get("[data-testid=\"checkbox\"]").check()

    // Prompt step 7: E clicar no botão "Cadastrar"
    cy.contains(/^\s*Cadastrar\s*$/).click()

    // Prompt step 8: E esperar 200ms
    cy.wait(200)

    // Prompt step 9: Então dever ser exibido o alerta  escrito "Cadastro realizado com sucesso!"
    cy.get('.alert').should("be.visible")
    cy.get('.alert').should("contain", "Cadastro realizado com sucesso")

    // Prompt step 10: E devo ser redirecionado para a página inicial
    cy.url().should("equal", "https://front.serverest.dev/admin/home")
  })
})