@search @smoke @send
Feature: Full Search
  As a clinician
  I want to search a patient by full information that I have
  So that I can review his/her condition

  Scenario:
    Given I am logged in as superClinician user to SEND Desktop

  Scenario Outline: Obs reviewer searches patient by FULL mrn and nhs numbers, first and last names
    When I search for patient's <detail>
    Then I should see matching result for patient's <detail>
    Examples:
      | detail     |
      | mrn number |
      | nhs number |
      | first name |
      | last name  |
      | ward       |

