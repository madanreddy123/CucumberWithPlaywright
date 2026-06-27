Feature: UPVCio Windows Desktop Automation

  @windows
  Scenario: Generate a quotation using the desktop application
    Given user opens the UPVCio Windows application
    When user enters company details in Windows app: "Madan Windows", "+3531234567", "Dublin, Ireland"
    And user enters client details in Windows app: "John Doe", "+3537654321", "Cork, Ireland"
    And user adds a quote item in Windows app: width "1000", height "1200", quantity "2", rate "50"
    Then the quotation summary in Windows app should show a updated total
