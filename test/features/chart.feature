@chart @smoke
Feature: Load Chart
  As a clinical staff
  I want to check the chart of the patient
  So that I can review his/her condition

  @send-entry
  Scenario: Load Chart on SEND Entry
    Given I am on clinician badge scan page
    And I scanned my standardClinician badge on SEND Entry
    When I scan 2D patient wristband
    And I confirm  patient
    Then the chart should be loaded

  @send
  Scenario: Load chart via Ward list on SEND Desktop
    Given I am logged in as superClinician user to SEND Desktop
    When I click on Ward List on side menu
    And I select a ward that has patient from the ward list
    When I click View Chart button of first patient
    Then the chart should be loaded

