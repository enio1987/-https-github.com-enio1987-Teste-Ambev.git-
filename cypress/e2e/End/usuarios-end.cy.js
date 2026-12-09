/// <reference types="cypress" />

describe('API ServeRest - Usuários e Login', () => {
  const baseUrl = 'https://serverest.dev/';
  const sufixo = `${Date.now()}${Math.floor(Math.random() * 100)}`;
  const usuarioTeste = {
    nome: `QA User ${sufixo}`,
    email: `qa.${sufixo}@teste.com`,
    password: 'teste',
    administrador: 'false',
  };

  let usuarioId;

  it('Deve cadastrar um novo usuário e realizar login com sucesso', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/usuarios`,
      body: usuarioTeste,
    }).then((resCadastro) => {
      expect(resCadastro.status).to.eq(201);
      expect(resCadastro.body.message).to.eq('Cadastro realizado com sucesso');
      usuarioId = resCadastro.body._id;

      cy.request({
        method: 'POST',
        url: `${baseUrl}/login`,
        body: {
          email: usuarioTeste.email,
          password: usuarioTeste.password,
        },
      }).then((resLogin) => {
        expect(resLogin.status).to.eq(200);
        expect(resLogin.body.message).to.eq('Login realizado com sucesso');
        expect(resLogin.body.authorization).to.be.a('string').and.not.be.empty;
      });
    });
  });

  after(() => {
    if (usuarioId) {
      cy.request({
        method: 'DELETE',
        url: `${baseUrl}/usuarios/${usuarioId}`,
        failOnStatusCode: false,
      });
    }
  });
});