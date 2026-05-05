describe('Feature: Cadastro de produto', () => {
 //Arrange
  beforeEach(() => {
    cy.visit('/login');
    cy.login();
  })

  
  it('Scenario: fazer cadastro de produto com sucesso', () => {
//Act  
    cy.get("[data-testid=\"cadastrar-produtos\"]").click()

    cy.get("[data-testid=\"nome\"]").type("Aspira bad")

    cy.get("[data-testid=\"preco\"]").type("199")

    cy.get("[data-testid=\"descricao\"]").type("Aspirador de pó potente e silencioso")

    cy.get("[data-testid=\"quantity\"]").type("10")

    cy.get('[data-testid="cadastarProdutos"]').click()
    
    //Assert
    cy.get('h1').should('have.text', 'Lista dos Produtos')

    
  })
})