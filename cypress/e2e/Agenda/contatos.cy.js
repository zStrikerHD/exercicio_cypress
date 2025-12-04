/// <reference types="cypress" />

describe('testando a pagina de contatos', () =>{
    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })

    it('Adicionando os contatos', () => {
        cy.get('input[type="text"]').type('Giovani')
        cy.get('input[type="email"]').type('GiovaniSanchez@test.com')
        cy.get('input[type="tel"]').type('11 12345678')
        cy.get('.adicionar').click()
    })

    it('Remover numero', () => {
        cy.get('.delete').first().click()
    })

    it('Editar numero', () => {
        cy.get('.edit').first().click()
        cy.get('input[type="text"]').clear().type('Giovani Sanchez')
        cy.get('input[type="email"]').clear().type('Giovani_sanchez08@hotmail.com')
        cy.get('input[type="tel"]').clear().type('21 12343456')
        cy.get('.alterar').click()
    })
})