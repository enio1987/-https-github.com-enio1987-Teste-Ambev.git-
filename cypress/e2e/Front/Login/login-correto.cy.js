/// <reference types="cypress" />

describe('Pagina de Login', () => {

    beforeEach(() => {
        cy.visit('https://front.serverest.dev/login')})

    it('Prencher Login Corretamente com usuario normal', ()=> {
        cy.login('enio.lourenco@marvel.com.br', 'human')
        cy.wait(2000)   
    })

    it('Prencher Login Corretamente com usuario normal adm', ()=> {
       cy.login('doom@marvel.com.br', 'human')
       cy.wait(2000)
    })


})