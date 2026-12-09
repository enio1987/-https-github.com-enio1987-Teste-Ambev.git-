/// <reference types="cypress" />

describe('Pagina de Cadastro', () => {
  const gerarUsuarioUnico = (prefixoNome, prefixoEmail) => {
    const id = `${Date.now()}${Math.floor(Math.random() * 100)}`;
    return {
      nome: `${prefixoNome} ${id.slice(-4)}`,
      email: `${prefixoEmail}.${id}@marvel.com.br`,
    };
  };

  beforeEach(() => {
    cy.visit('https://front.serverest.dev/login');
  });

  it('Preencher os campos dos usuarios corretamente para cadastrar um novo usuario', () => {
    const { nome, email } = gerarUsuarioUnico('Peter Quill', 'peter.quill');

    cy.cadastro(nome, email, 'hibrido');
    cy.get('.alert-link').should('have.text', 'Cadastro realizado com sucesso');
    cy.wait(2000)
  });

});

