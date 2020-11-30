@search @smoke @send
Feature: Partial Search
  As a clinical staff
  I want to search patient by partial information that I have
  So that I can review his/her condition

  Background:
    Given I am logged in as superClinician user to SEND Desktop

  Scenario Outline: Obs reviewer searches patient by minimum 3 and more characters of mrn and nhs numbers, first and last names
    When I search first <numberOf> characters of patient's <detail>
    Then I should see matching result for patient's <detail>
    Examples:
      | detail     | numberOf |
      | first name | 3        |
      | first name | 4        |
      | last name  | 3        |
      | last name  | 4        |
      | ward       | 3        |
      | ward       | 4        |
