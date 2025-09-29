describe('Suíte de Testes de Autenticação (Login)', () => {

    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/v1/');
    });

    // 1. Cenário de Falha: Usuário Bloqueado
    it('Deve falhar o login e exibir erro para usuário bloqueado', () => {
        cy.get('[data-test="username"]').clear().type('locked_out_user');
        cy.get('[data-test="password"]').clear().type('secret_sauce');
        cy.get('#login-button').click();
        
        cy.get('[data-test="error"]')
            .should('be.visible')
            .and('contain', 'Epic sadface: Sorry, this user has been locked out.');
    });

    // 2. Cenário de Sucesso: Login Padrão 
    it('Deve realizar o login com sucesso usando credenciais válidas', () => {
        cy.get('[data-test="username"]').clear().type('standard_user');
        cy.get('[data-test="password"]').clear().type('secret_sauce');
        cy.get('#login-button').click();
        
        cy.url().should('include', '/inventory.html');
    });
    
    // 3. Cenário de Falha: Senha Inválida
    it('Deve falhar o login e exibir erro para credenciais inválidas', () => {
        cy.get('[data-test="username"]').clear().type('standard_user');
        cy.get('[data-test="password"]').clear().type('senha_incorreta');
        cy.get('#login-button').click();
        
        cy.get('[data-test="error"]') 
            .should('be.visible')
            .and('contain', 'Username and password do not match any user in this service'); 
    });
    
    // 4. Cenário de Falha: Campos Vazios
    it('Deve falhar o login e exibir erro quando os campos estão vazios', () => {
        cy.get('#login-button').click(); 
        
        cy.get('[data-test="error"]') 
            .should('be.visible')
            .and('contain', 'Username is required'); 
    });
});


