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

Cypress.Commands.add('loginincorreto', (email, password) => {
    cy.get('.font-robot').should("have.text", 'Login')
    cy.get('[data-testid="email"]').type(email).as('Digitar e-mail')
    cy.get('[data-testid="senha"]').type(password).as('Digitar password')
    cy.get('[data-testid="entrar"]').click().as('Clicar no botão entrar')
    cy.get('.alert > :nth-child(2)').should("have.text", 'Email e/ou senha inválidos')
    cy.wait(2000)
})

Cypress.Commands.add('cadastro', (nome, email, password) => {
  cy.intercept('POST', 'https://serverest.dev/usuarios').as('postUsuario');

  cy.get('[data-testid="cadastrar"]').click().as('Clicar no botão de Cadastro');
  cy.get('[data-testid="nome"]').type(nome).as('Digitar nome');
  cy.get('[data-testid="email"]').type(email).as('Digitar email');
  cy.get('[data-testid="password"]').type(password).as('Digitar password');
  cy.get('[data-testid="cadastrar"]').click().as('terminar o cadastro');

  cy.wait('@postUsuario').then((interception) => {
    const status = interception.response.statusCode;

    if (status === 400) {
      cy.log(`Erro 400 - Cadastro já existente: ${JSON.stringify(interception.response.body)}`);
    }

    expect(status).to.be.oneOf([201, 400]);

    cy.request({
      method: 'GET',
      url: 'https://serverest.dev/usuarios',
    }).then((resGet) => {
      expect(resGet.status).to.eq(200);
      expect(resGet.body.usuarios).to.be.an('array');
    });
  });
});

Cypress.Commands.add('cadastro', (nome, email, password)=> {
    cy.get('[data-testid="cadastrar"]').click().as('Clicar no botão de Cadastro')
    cy.get('.font-robot').should('have.text', 'Cadastro')
    cy.get('[data-testid="nome"]').type(nome).as('Digitar nome')
    cy.get('[data-testid="email"]').type(email).as('Digitar email')
    cy.get('[data-testid="password"]').type(password).as('Digitar password')
    cy.get('[data-testid="cadastrar"]').click().as('terminar o cadastro')
})

Cypress.Commands.add('cadastroadm', (nome, email, password)=> {
    cy.get('[data-testid="cadastrar"]').click().as('Clicar no botão de Cadastro')
    cy.get('.font-robot').should('have.text', 'Cadastro')
    cy.get('[data-testid="nome"]').type(nome).as('Digitar nome')
    cy.get('[data-testid="email"]').type(email).as('Digitar email')
    cy.get('[data-testid="password"]').type(password).as('Digitar password')
    cy.get('[data-testid="checkbox"]').click()
    cy.get('[data-testid="cadastrar"]').click().as('terminar o cadastro')
})

Cypress.Commands.add('buscarproduto', (produto)=> {
    cy.get('[data-testid="pesquisar"]').type(produto)
    cy.get('[data-testid="botaoPesquisar"]').click().as('Produto Encontrado')
    cy.wait(2000)
})

Cypress.Commands.add('verdetalhesdoproduto', ()=> {
    cy.get('[href="/detalhesProduto/iazOxDaeavrQ77Rw"] > .card-link').click()
    cy.wait(2000)
    cy.get('[data-testid="voltarHome"]').click()
    cy.get('[href="/detalhesProduto/BeeJh5lz3k6kSIzA"] > .card-link').click()
    cy.wait(2000)
    cy.get('[data-testid="voltarHome"]').click()
    cy.get('[href="/detalhesProduto/K6leHdftCeOJj8BJ"] > .card-link').click()
    cy.wait(2000)
    cy.get('[data-testid="voltarHome"]').click()
})

Cypress.Commands.add('listadeprodutos', ()=> {
    cy.get(':nth-child(1) > .card-body > div > [href="/minhaListaDeProdutos"] > [data-testid="adicionarNaLista"]').click()
    cy.get('[data-testid="adicionar carrinho"]').click().as('Adicionar produtos na Lista de Compras')
    cy.get('[data-testid="lista-de-compras"]').click().as('Acessar Lista de Compras')
    cy.wait(2000)
    cy.get('[data-testid="paginaInicial"]').click().as('Voltar para Pagina Inicial')
})

Cypress.Commands.add('maislistadeprodutos', ()=> {
    cy.get(':nth-child(1) > .card-body > div > [href="/minhaListaDeProdutos"] > [data-testid="adicionarNaLista"]').click()
    cy.get('[data-testid="adicionar carrinho"]').click().as('Adicionar produtos na Lista de Compras')
    cy.get('[data-testid="lista-de-compras"]').click().as('Acessar Lista de Compras')
    cy.get('[data-testid="product-increase-quantity"]').click().as('Aumentar a quantidade de produtos')
    cy.wait(2000)
    cy.scrollTo('top')
    cy.get('[data-testid="lista-de-compras"]').click().as('Acessar Lista de Compras')
    cy.wait(2000)
})

Cypress.Commands.add('limparprodutos', ()=> {
    cy.get('[data-testid="lista-de-compras"]').click().as('Acessar Lista de Compras')
    cy.get('[data-testid="limparLista"]').click().as('Limpar o Produto')
})
