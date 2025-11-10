describe('RF15 - Acesso à aba "Comentadas"', () => {

    beforeEach(() => {
        cy.viewport(1280, 800);
        cy.visit('https://www.pelando.com.br');
    });

    it('CT71 - Deve exibir promoções relevantes na aba "Comentadas"', () => {

        cy.contains('Comentadas').click();

        cy.url().should('include', '/comentadas');
    });

    it('CT72 - Deve acessar a loja do produto da aba "Comentadas"', () => {

        cy.contains('Comentadas').click();

        cy.url().should('include', '/comentadas');

        cy.get(':nth-child(1) > ._deal-card_1jdb6_25 > ._deal-card-image-container_1glvo_31 > a > ._deal-card-image_1glvo_31').click()// ou outro seletor de promoção

        cy.get('.deal-actions-container > .link-button > .astro-nqmesvxd > svg').click()
    });
});