/// <reference types="cypress" />

describe('Pagina de Cadastro', () => {

    beforeEach(() => {
        cy.visit('https://front.serverest.dev/login')
    })
        it('Preencher os campos dos usuarios incorretamente com carateres especiais', ()=> {
            cy.cadastro('Peter Quill', 'peter.çuill@marvel.com.br', 'hibrido')
        })

        it('Preencher os campos dos usuarios incorretamente com carateres especiais', () => {
            cy.cadastro('516151661', '%%%%%', '1')
        })

        it('Preencher os campos dos usuarios incorretamente com carateres especiais', ()=> {
            cy.cadastro('Enio', 'testemail.com', 'human')
        })

        it('Preencher os campos dos usuarios incorretamente com carateres especiais', () => {
            cy.cadastro('Doctor Doom', 'teste*mail.com', 'oi')
        })

})