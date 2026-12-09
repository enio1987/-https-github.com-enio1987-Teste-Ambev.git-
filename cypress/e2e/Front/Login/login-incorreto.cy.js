/// <reference types="cypress" />

describe('Pagina de Login', () => {

    beforeEach(() => {
        cy.visit('https://front.serverest.dev/login')})

    it('Prencher Login Corretamente com senha incorreta', ()=> {
        cy.loginincorreto('doom@marvel.com.br', '123')       
    })

    it('Prencher com email incorreto e senha correta', ()=> {
       cy.loginincorreto('doom12@marvel.com.br', 'human')
    })

})