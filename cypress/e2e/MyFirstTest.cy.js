describe('My First Test', () =>
{
    it('verify title - Positive', () =>
    {
        
        cy.visit("https://cypress.io/")
        cy.title().should('include', 'Cypress')

    })

    it('verify title - Negative', () =>
    {
        cy.visit("https://cypress.io/")
        cy.title().should('include', 'Cypress123!!!')

    }) 
})