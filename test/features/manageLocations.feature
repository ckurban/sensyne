@send @locations
Feature: Managing locations
  As an IT admin
  I want to manage my trust's locations
  So that my users can find their patients

  @uc8 @SEND-2047 @defect
  Scenario Outline: Managing locations
    Given I am logged in as itAdmin user
    And I navigate to the locations page
    When I add a new <location>
    Then I should see newly created <location> in the list
    When I edit the <location>
    Then I should see the <location> has been updated in the list
    When I deactivate the <location>
    Then I should see the <location> under the inactive tab in the list
    Examples:
      | location |
      | hospital |
      | ward     |

  @uc8
  Scenario: Filtering locations
    Given I am logged in as itAdmin user
    And I navigate to the locations page
    When I select a hospital
    Then I should see only the wards in that hospital
