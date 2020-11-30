@send-entry
Feature: Barcode Scan
  As a clinical staff
  I want to scan clinician and patient barcode
  So that I can review his/her condition

  Scenario: Successful device activation
    Given I am on device activation page
    And I enter device activation code
    Then I should be redirected to clinical scan page

  Scenario Outline: Successful barcode scan
    Given I scanned my <userType> badge on SEND Entry
    Then I should be on patient scan page
    Examples:
      | userType           |
      | standardClinician  |
      | superClinician     |
      | temporaryClinician |

  Scenario: Successful 1D barcode scan for patient
    Given I scanned my standardClinician badge on SEND Entry
    When I scan 1D patient wristband
    And I confirm  patient
    Then the chart should be loaded
    And I log out from SEND Entry via the Chart page

  Scenario: IT Admin barcode should not work on SEND Entry
    Given I scanned my administrator badge on SEND Entry
    Then I should not be on patient scan page

  Scenario Outline: Inactive clinicians should not have access to the SEND Entry
    Given I scanned my <userType> badge on SEND Entry
    Then I should not be on patient scan page
    Examples:
      | userType                    |
      | inactive_standardClinician  |
      | inactive_superClinician     |
      | inactive_temporaryClinician |

  Scenario: Scan barcode of discharged patient
    Given I scanned my standardClinician badge on SEND Entry
    When I scan discharged patient wristband
    And I confirm discharged patient
    Then I should see Load previous encounter button
    And I log out from SEND Entry via the Chart page

  Scenario: Successful barcode scan for patient NOT in Send Entry
    Given I scanned my standardClinician badge on SEND Entry
    When I scan non existing patient wristband
    Then I should get not admitted warning
    And I confirm non existing patient
    Then the chart should be loaded
    And I log out from SEND Entry via the Chart page

  Scenario: Scan patient wristband that mismatch a ward
    Given I scanned my standardClinician badge on SEND Entry
    When I scan patient wristband in a device that belongs to a different ward
    Then I should get mismatched ward warning

  Scenario: Scan malformed patient wristband
    Given I scanned my standardClinician badge on SEND Entry
    When I scan malformed patient wristband
    Then I should not be on patient chart page
    And I log out from patient scan page
