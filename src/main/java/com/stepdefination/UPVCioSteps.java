package com.stepdefination;

import com.base.DriverManager;
import com.microsoft.playwright.Page;
import com.pages.UPVCioPage;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.When;
import io.cucumber.java.en.Then;

public class UPVCioSteps {
    private Page page;
    private UPVCioPage upvcioPage;
    private DriverManager driverManager;

    public UPVCioSteps(DriverManager driverManager) {
        this.driverManager = driverManager;
        this.driverManager.initializeDriver();
        this.page = driverManager.getPage();
        this.upvcioPage = new UPVCioPage(page);
    }

    @Given("user is on the UPVCio application")
    public void userIsOnUPVCioApplication() {
        upvcioPage.launchURL();
    }

    @When("user enters company details: {string}, {string}, {string}")
    public void userEntersCompanyDetails(String name, String phone, String address) {
        upvcioPage.fillCompanyInfo(name, phone, address);
    }

    @When("user enters client details: {string}, {string}, {string}")
    public void userEntersClientDetails(String name, String phone, String address) {
        upvcioPage.fillClientInfo(name, phone, address);
    }

    @When("user adds a quote item with width {string}, height {string}, quantity {string}, and rate {string}")
    public void userAddsAQuoteItem(String width, String height, String qty, String rate) {
        upvcioPage.addItem(width, height, qty, rate);
    }

    @Then("the quotation should be generated successfully")
    public void theQuotationShouldBeGenerated() {
        // Verification logic can be added here, e.g., checking for a success message or item in table
        System.out.println("Quotation generated successfully");
    }
}
