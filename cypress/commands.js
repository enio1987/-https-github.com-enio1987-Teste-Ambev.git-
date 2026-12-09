Cypress.Commands.add('login', (email, password) => {
  cy.request({
    method: 'POST',
    url: 'https://serverest.dev/login',
    body: { email, password },
  }).then((res) => {
    expect(res.status).to.eq(200);
    const token = res.body.authorization;

    cy.request({
      method: 'GET',
      url: 'https://serverest.dev/usuarios',
      headers: { Authorization: token },
    }).then((resUsers) => {
      expect(resUsers.status).to.eq(200);
    });
  });

  cy.get('.font-robot').should('have.text', 'Login');
  cy.get('[data-testid="email"]').type(email).as('Digitar e-mail');
  cy.get('[data-testid="senha"]').type(password).as('Digitar password');
  cy.get('[data-testid="entrar"]').click().as('Clicar no botão entrar');
});