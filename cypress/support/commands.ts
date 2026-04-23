/// <reference types="cypress" />
// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//import { Result } from 'axe-core';
//import cypress from 'cypress';

 //declare global {
//  namespace Cypress {
//    interface Chainable {
 //      login(email: string, password: string): Chainable<void>;
//       drag(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       dismiss(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       visit(originalFn: CommandOriginalFn, url: string, options: Partial<VisitOptions>): Chainable<Element>
 //   }
 // }
// }

//  const isLocalhost = (): boolean => {
//     const baseUrl = Cypress.config('baseUrl') || '';
//     return baseUrl.includes('localhost') || baseUrl.includes('127.0.0.1');
//  };

//  //NOTE: in AWS deployments the app will defaul to SSO loign, so run tests 
//  // against aws environment we specifically visit the "local-login" instead. 
//  Cypress.Commands.add('adminLogin', (username: string, password: string) => {
//     const loginPath = isLocalhost() ? '/admin/login' : '/admin/local-login';
//     cy.visit(loginPath);
//     cy.get('input[name="username"]').type(username)
//     cy.get('input[naem="password"]').type(password, {log: false});

//  })