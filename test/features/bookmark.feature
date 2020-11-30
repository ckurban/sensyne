@bookmarks @SEND-2145
Feature: Add Bookmark
  As a clinician
  I want to add bookmark of the patient
  So that I can quickly review their condition

  @send
  Scenario: Bookmarking a patient from the search function
    Given I am a superClinician viewing my bookmarks
    When I bookmark the patient from search
    Then I see that the patient is bookmarked
    When I remove the bookmark from the patient
    Then I see that the patient is not bookmarked

  @send-entry @regression @gui
  Scenario: Bookmarking a patient from their chart
    Given I am a superClinician viewing a patient's chart in SEND Entry
    When I bookmark the patient from their chart
    And I log out from SEND Entry via the Chart page
    And I view my bookmarks on SEND Desktop
    Then I see that the patient is bookmarked
    When I remove the bookmark from the patient
    Then I see that the patient is not bookmarked

  @send
  Scenario: Super Clinician add patient to bookmark via ward list - view in bookmarks
    Given I am a superClinician viewing my bookmarks
    When I bookmark the patient from the patient list
    Then I see that the patient is bookmarked
    When I remove the bookmark from the patient
    Then I see that the patient is not bookmarked

  @send
  Scenario: Bookmarking a ward from the search results page
    Given I am a superClinician viewing my bookmarks
    When I bookmark a ward from search result
    Then I see ward bookmarked in bookmarks wards tab
    When I remove a ward from bookmark
    Then I see that the ward is not bookmarked

  @send
  Scenario: Booking a ward from the Ward List
    Given I am a superClinician viewing my bookmarks
    When I bookmark a ward from Ward List
    Then I see ward is bookmarked in bookmarks wards tab



