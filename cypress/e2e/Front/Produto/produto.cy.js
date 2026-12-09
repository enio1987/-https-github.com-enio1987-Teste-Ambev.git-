/// <reference types="cypress" />

describe('Acesso aos Produtos', () => {
  const email = 'doom@marvel.com.br';
  const senha = 'human';

  const fazerLogin = () => {
    cy.visit('https://front.serverest.dev/login');
    cy.login(email, senha);
  };

  it('Realizar Pesquisa de Produtos', () => {
    fazerLogin();

    const buscas = [
      { termo: 'Produto Teste QA', alias: 'Primeiro_Produto' },
      { termo: 'Samsung 60 polegadas', alias: 'Segundo_Produto' },
      { termo: 'Logitech MX Vertical', alias: 'Terceiro_Produto' },
    ];

    buscas.forEach(({ termo, alias }) => {
      cy.get('[data-testid="pesquisar"]').clear();
      cy.buscarproduto(termo).as(alias);
    });
  });

   it('Ver detalhes do produto', () => {
    fazerLogin();
    cy.verdetalhesdoproduto();
  });

  it('Adicionar dentro da lista de produto', () => {
    fazerLogin();
    cy.listadeprodutos();
  });

  it('Aumentar o contador do Produto', () => {
    fazerLogin();
    cy.maislistadeprodutos();
  });

  it('Limpar produtos da listagem', () => {
    fazerLogin();
    cy.listadeprodutos();
    cy.limparprodutos();
  });

});