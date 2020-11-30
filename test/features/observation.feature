@observation
Feature: Observation
  As a clinical staff
  I want to capture the observations
  So that it is stored for future reference

  @send-entry
  Scenario: Raise Observations errors on SEND Entry
    Given I am a superClinician viewing a patient's chart in SEND Entry
    When I enter invalid input for below obs I should see error message displayed
      | Time             |
      | Temperature      |
      | Blood pressure   |
      | Heart rate       |
      | Respiratory rate |
      | O2 saturation    |
      | O2 therapy       |
    And I log out from SEND Entry via the Chart page

  @smoke
  Scenario Outline: Obs Taker captures full observations in SEND desktop review and SEND Entry modes
    Given I am a superClinician viewing a patient's chart in <app>
    When I take below obs in chart page
      | Temperature      |
      | Blood pressure   |
      | Heart rate       |
      | Respiratory rate |
      | O2 saturation    |
      | O2 therapy       |
      | Consciousness    |
      | Clinical concern |
    Then I see all observations saved
    And I log out from <app> via the Chart page
    @send
    Examples:
      | app  |
      | SEND |
    @send-entry
    Examples:
      | app        |
      | SEND Entry |

  @smoke
  Scenario Outline: Obs Taker captures partial observations in SEND desktop review and SEND Entry modes
    Given I am a superClinician viewing a patient's chart in <app>
    When I take below obs in chart page
      | Temperature      |
      | Respiratory rate |
      | O2 saturation    |
    Then I should see partial observations saved
    And I log out from <app> via the Chart page
    @send
    Examples:
      | app  |
      | SEND |
    @send-entry
    Examples:
      | app        |
      | SEND Entry |

  @send
  Scenario: Obs Taker attempts to take all obs - but patient refuses all observations
    Given I am a superClinician viewing a patient's chart in SEND
    And I attempt to take observations but patient refuses all observations
    And All obs should show RFD sign

  Scenario Outline: Obs Taker attempts to take some obs - but patient refuses some observations
    Given I am a superClinician viewing a patient's chart in <app>
    When I take below obs in chart but patient refuses
      | Temperature    |
      | Blood pressure |
      | Heart rate     |
    And Below obs should show RFD sign
      | Temperature    |
      | Blood pressure |
      | Heart rate     |
    And I log out from <app> via the Chart page
    @send
    Examples:
      | app  |
      | SEND |
    @send-entry
    Examples:
      | app        |
      | SEND Entry |

  @send-entry @gui
  Scenario: Validation errors on SEND Entry for O2 therapy
    Given I am a superClinician viewing a patient's chart in SEND Entry
    When I enter invalid input for below mask type I should see error message displayed
      | venturi    |
      | humidified |
      | nasal      |
      | simple     |
      | resv       |
      | cpap       |
      | niv        |
      | highFlow   |
