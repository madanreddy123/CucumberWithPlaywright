Feature: UPVCio Quotation Generation

  @rr
  Scenario: Generate a quotation for a client
    Given user is on the UPVCio application
    When user enters company details: "Madan Windows", "+3531234567", "Dublin, Ireland"
    And user enters client details: "John Doe", "+3537654321", "Cork, Ireland"
    And user adds a quote item with width "1000", height "1200", quantity "2", and rate "50"
    Then the quotation should be generated successfully
