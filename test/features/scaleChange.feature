@scale @send
Feature: Change of scale
  As a clinical staff
  I want to change the spo2 scale of the patient
  So that correct treatment has been given

  Scenario Outline: SpO2 Scale change SEND
    Given I am on patient chart from SEND as <userType>
    When I change SpO2 Scale from 1 to 2
    Then Scale should change to 2
    When I change SpO2 Scale from 2 to 1
    Then Scale should change to 1
    And I log out from <app> via the Chart page
    Examples:
      | userType          | app  |
      | standardClinician | SEND |
      | superClinician    | SEND |

  Scenario: Removing the SpO2 Scale change permission
    Given Admin removes SpO2 Scale change permission from below written clinicians
      | standardClinician |
      | superClinician    |

  Scenario Outline: Clinicians that do not have SpO2 Scale change permission
    Given I am on patient chart from SEND as <userType>
    When I click on FAB button
    Then I should not see the SpO2 scale button
    Examples:
      | userType           |
      | superClinician     |
      | standardClinician  |
    @SEND-2090
    Examples:
      | userType           |
      | temporaryClinician |
