@smoke @send
Feature: Drawer options
  As a user
  I want view the options
  So that I can view different options list

  Scenario Outline: Obs Reviewer or IT Admin is presented with patient list and other list options
    Given I am logged in as <userType> user to SEND Desktop
    Then I see below sidebar menu options <SideMenuOptions>
    And I log out via the Dashboard menu
    Examples:
      | userType       | SideMenuOptions                 |
      | itAdmin        | User List,Device List,Locations |
      | superClinician | Patient List,Ward List          |
