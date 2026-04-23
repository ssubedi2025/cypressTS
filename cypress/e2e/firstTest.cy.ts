/// <reference types="cypress"/>

describe('Main Page Tests', () =>{
    
beforeEach('Open test application', () =>{
    cy.visit('/');
    cy.contains('Forms').click()
  //  cy.contains('Form Layouts').click()
    
    
});

it('Hello world 1', () => {

    // web page by Tag name input
    cy.get('input')

    //to find by ID
    cy.get('#inputEmail1')

    //to find by class value
    cy.get('.input-full-width')

    //by attribute
    cy.get('[fullwidth]')

    //by attribute and value
    cy.get('[placeholder="Email"]')

    //by entire class value is also attribute
    cy.get('[class="input-full-width size-medium status-basic shape-rectangle nb-transition"]')

    //how to combine several attribute
    cy.get('[placeholder="Email"][fullwidth]')
    cy.get('input[placeholder="Email"]')

    //find  by data-cy attribute
    cy.get('[data-cy="inputEmail1"]')
    
    
})

    it.only('Cypress Locator Methods', () =>{
   //Theory
   //get() -- to find elements on the page globally
   //find() -- to find only child elements
   // contains() -- to find web elements by text

        cy.contains('Sign in')
        cy.contains('[status="warning"]', 'Sign in')
        cy.contains('nb-card', 'Horizontal form').find('button')
        cy.contains('nb-card', 'Horizontal form').contains('Sign in')
        cy.contains('nb-card', 'Horizontal form').get('button')
    })

    it.only('Child Elements', () =>{
         cy.contains('nb-card', 'Using the Grid').find('.row').find('button')
         cy.get('nb-card').find('nb-radio-group').contains('Option 1')
         cy.get('nb-card nb-radio-group').contains('Option 1')

    })

})