
Feature: Login functionality

    Background:
        Given user login the sauce page

    @smoke
    Scenario: Successful valid login
        When user enters the username "standard_user"
        And user enters the password "secret_sauce"
        And user clicks login button
        Then validate the homepage

    Scenario: Unsuccessful login
        When user enters the username "Test two"
        And user enters the password "Admin@321"
        And user clicks login button
        Then validate the login error

    Scenario Outline: Validate the login credentials
        When user enters the username "<username>"
        And user enters the password "<password>"
        And user clicks login button
        Then validate the login error

        Examples:
            | username | password  |
            | Admin1   | value 1   |
            | Admin2   | value 2   |
            | Admin3   | value 3   |
