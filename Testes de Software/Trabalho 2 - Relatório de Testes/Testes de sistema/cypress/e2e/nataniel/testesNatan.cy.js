describe('Página inicial pelando', () => {
    beforeEach(() => {
        cy.viewport(1280, 800)
        cy.visit('https://www.pelando.com.br')
    })

    it('Buscar palavra chave', () => {
        cy.get('._search-desktop_b6e37_31 > input').last().type('notebook{enter}')
        cy.wait(1000)
        cy.get('.search-heading-desktop-text > h1 > .search-term').contains('notebook')

    })

    it( "Selecionar primeira promoção da tela incial", () => {
        cy.wait(5000)
        cy.get(':nth-child(1) > ._deal-card_1jdb6_25 > ._default-deal-card-actions_1mw5o_128 > ._deal-card-action_18w7j_31').click()
        cy.wait(5000)
        cy.get('.deal-actions-container > .link-button').should('be.visible')
        cy.get('.content-header > .heading').should('be.visible')
        cy.get('.price > [data-inactive="false"]').should('be.visible')
    })

    it("Buscar cupom Nike", () => {
        cy.get('[aria-label="Cupons"]').click()
        cy.get('.stores-grid > [href="/cupons-de-descontos/nike.com.br"]').click().should('be.visible')
        cy.get('.title-container > .title').contains('Cupons de Desconto Nike')
    })

    it("Acessar recentes, acessar primeira promoção e ir para loja", () => {
        cy.get('#FEED_RECENTS').click()
        cy.wait(5000)
        cy.get(':nth-child(1) > ._deal-card_1jdb6_25 > ._default-deal-card-header_1mw5o_51 > ._title_mszsg_31').click()
        cy.wait(2000)
        cy.get('.coupon-code-actions-container > .link-button').click()
    })
})