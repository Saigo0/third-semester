describe('Busca de cumpom por letra', () => {

    it('Deve permitir que o usuário busque cupons por letra da empresa', () => {


        cy.viewport(1280,800);

        cy.visit('https://www.pelando.com.br/');

        cy.wait(3000);

        cy.get('.navbar-left-items > .navbar-item > .navbar-item-text').click();

        cy.wait(2000);
        cy.get('[href="#N"]').click();
        cy.wait(2000);
        cy.get('.stores-grid > [href="/cupons-de-descontos/nike.com.br"]').click();


    });

});
