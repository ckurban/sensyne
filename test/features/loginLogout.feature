@login @smoke @send
Feature: Login
  As a user
  I want to login
  So that I can navigate to the site

  Scenario: Successful login and logout for IT Admin
    Given I am logged in as itAdmin user
    And I should be logged in on Dashboard page
    When I log out via the Dashboard menu
    Then I should be redirected to login page

  Scenario: Successful login and logout from SEND Desktop
    Given I am logged in as superClinician user
    And I should be logged in on Sensyne Hub page
    And I select the product SEND
    When I log out via the Dashboard menu
    Then I should be redirected to login page

  Scenario: Successful login and logout from SENSYNE Hub
    Given I am logged in as superClinician user
    And I should be logged in on Sensyne Hub page
    When I log out from Sensyne Hub page
    Then I should be redirected to login page
