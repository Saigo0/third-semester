describe('Interação com promoções', () => {

    it('Deve permitir que o usuário interaja com promoções', () => {


        cy.viewport(1280,800);
        cy.visit('https://www.pelando.com.br/');

        cy.wait(3000);
        cy.get('#avatar-button > .preact-icon').click();
        cy.wait(2000);
        cy.get('._menu_165zd_77 > :nth-child(1) > :nth-child(1)').click();

        cy.wait(2000);

        cy.get('[aria-label="Entrar com e-mail"]').click();

        cy.wait(2000);


        const email = `teste_${Date.now()}@email.com`;
        cy.get('input[type="email"]').type(email);
        cy.wait(2000);
        cy.contains('Continuar com e-mail').click();
        cy.wait(2000);
        const senha = 'Teste1234!';
        cy.get('.password-form-group > :nth-child(2) > ._input-container_wtgyq_5 > ._input-field_wtgyq_41').type(senha);

        const senha2 = 'Teste1234!';
        cy.get(':nth-child(3) > ._input-container_wtgyq_5 > ._input-field_wtgyq_41').type(senha);


        cy.get('input[type="checkbox"]').check({ force: true });
        cy.wait(1000);
        // Clicar em "Continuar"
        cy.get('form > ._button-component_19nbz_1').click();
        cy.wait(4000);
        cy.get('.header > #close-modal > .astro-nqmesvxd').click();
        cy.wait(1000);



        cy.get(':nth-child(1) > ._deal-card_1jdb6_25 > ._default-deal-card-header_1mw5o_51 > ._title_mszsg_31').click();
        cy.wait(2000);


        const comentario = 'Ótima promoção';
        cy.get('.comments > .container > astro-island > ._dealComments_195q5_7 > .preact-deal-comment-input > .preact-deal-comment-input-editor > ._editor-container_1ydp7_31 > ._editor_1ydp7_31 > .ql-editor > p').type(comentario);
        cy.wait(2000);

        cy.end();


    });

});
