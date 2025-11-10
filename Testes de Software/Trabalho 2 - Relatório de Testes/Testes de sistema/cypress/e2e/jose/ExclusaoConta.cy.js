describe('CT69 e CT70 - Exclusão da conta', () => {
  beforeEach(() => {

    cy.viewport(1280, 800)
    cy.visit('https://www.pelando.com.br').should('exist')

    cy.get('#avatar-button > .preact-icon').should('be.visible')
    cy.get('#avatar-button > .preact-icon').click()

    cy.get('._menu_165zd_77 > :nth-child(1) > :nth-child(1)').should('be.visible')
    cy.get('._menu_165zd_77 > :nth-child(1) > :nth-child(1)').click()

    cy.get('[aria-label="Entrar com e-mail"]').click()



    cy.get('input[type="email"]').type('jose.otavio2707@gmail.com{enter}')

    cy.get('.sign-in-with-email-and-password').click()



    cy.get(':nth-child(2) > ._input-group_wtgyq_1 > ._input-container_wtgyq_5 > ._input-field_wtgyq_41')


    cy.get('input[type="password"]').type('Saigo2707@{enter}');

  });

  it('CT 69 - Deve acessar configurações e excluir a conta', () => {

    cy.get('#avatar-button > .preact-icon').should('be.visible')
    cy.wait(1000);
    cy.get('#avatar-button > .preact-icon').click();


    cy.contains('Configurações').click();


    cy.contains('Excluir conta').click();


    cy.contains('Excluir minha conta').click();

    cy.get('[open=""] > ._content_s3lhn_105 > ._container_112n0_5 > ._button-component_19nbz_1').click()
  });

  it('CT 70 - Deve voltar à página inicial após exclusão', () => {
    cy.get('#avatar-button > .preact-icon').should('be.visible')
    cy.wait(1000);
    cy.get('#avatar-button > .preact-icon').click();
    cy.contains('Configurações').click();
    cy.contains('Excluir conta').click();
    cy.contains('Excluir minha conta').click();
    cy.get('[open=""] > ._content_s3lhn_105 > ._container_112n0_5 > ._button-component_19nbz_1').click()
    cy.get('.navbar-left-items > [href="https://www.pelando.com.br/"] > .pelando-logo').click()
  });
});
