Feature: Datatable conecpt

@raw
Scenario: Validate the raw method
When I have provided the account details
    |   Name       |   Value  |
    |   Boopathy   |   Admin |
    |   Ravi       |   cons   |

@rows
Scenario: Validate the row method
When I have provided the account details rows
    |   Name       |   Value  |
    |   Boopathy   |   Admin1 |
    |   Ravi       |   cons2  |

@hashes
Scenario: Validate the hashes method
When I have provided the account details hashes
    |   Name       |   Value  |
    |   Boopathy   |   Admin2 |
    |   Ravi       |   cons3 |

    @rowshashes
    Scenario: Validate the rowshashes method
        When EmpId have provided the account details rowshashes
            | EmployeeName | EmpId  |
            | Boopathy     | Emp123 |
            | Ravi         | Emp321 |