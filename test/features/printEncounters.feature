@send @print-encounters
Feature: Print previous encounters
   As a clinician using SEND Review
   I want to be able to print previous encounters
   So that I can hand a printed patient chart with all information to a hospital which is not using SEND

    Scenario: Print chart supports multiple encounters
        Given I am on multiple encounters patient chart from SEND as superClinician
        When I select print charts
        Then I see 2 open encounters
        And I see 2 closed encounters

    Scenario Outline: Encounters with no observations can not be printed
        Given I am on multiple encounters patient chart from SEND as superClinician
        When I select print charts
        Then I see <observations> observations for <state> encounter <encounter>
        And The print button for <state> encounter <encounter> is <button_state>

        Examples:
        |  state | encounter | observations | button_state |
        |   open |         0 |            1 |      enabled |
        |   open |         1 |            0 |     disabled |
        | closed |         0 |            0 |     disabled |
        | closed |         1 |            1 |      enabled |

    @defect @SHE-305 @SEND-2023
    Scenario Outline: Print dialog shows new observations without page refresh
        Given I am on multiple encounters patient chart from SEND as superClinician
        And I select print charts
        And New observation is recorded for open encounter <encounter>
        And I close print charts dialog
        When I select print charts
        Then I see <updated_observations> observations for open encounter <encounter>
        And The print button for open encounter <encounter> is <button_state>

        Examples:
        | encounter | updated_observations | button_state |
        |         0 |                    2 |      enabled |

