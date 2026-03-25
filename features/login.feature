Feature: User Login

  Scenario: Successful login with valid credentials
    Given I open the application "<url>"
    When I enter username "tomsmith" and password "SuperSecretPassword!"
    And I click the login button
    Then I should be logged in successfully
    And a screenshot is taken
    Examples:
      | url                                        | 
      | https://the-internet.herokuapp.com/login   |
