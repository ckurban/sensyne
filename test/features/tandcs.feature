@TandCs @send
Feature: Accept T&Cs
  As a Clinician
  I want to be provided with Terms and Conditions
  So that I can agree whether to use the product

  Scenario: Accept TandCs
    Given I create clinician with API
    When I am logged in as clinician to SEND Desktop
    Then I see Terms and Conditions page
    When I accept Terms and Conditions
    Then I see Terms and Conditions page disappeared
