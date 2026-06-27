package com.stepdefination;

import com.base.DriverManager;
import com.pages.UPVCioWindowsPage;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.When;
import io.cucumber.java.en.Then;

public class UPVCioWindowsSteps {
    private DriverManager driverManager;
    private UPVCioWindowsPage windowsPage;

    public UPVCioWindowsSteps(DriverManager driverManager) {
        this.driverManager = driverManager;
    }

    @Given("user opens the UPVCio Windows application")
    public void userOpensWindowsApp() {
        driverManager.initializeWindowsDriver();
        windowsPage = new UPVCioWindowsPage(driverManager.getWinDriver());
    }

    @When("user enters company details in Windows app: {string}, {string}, {string}")
    public void userEntersCompanyDetails(String name, String phone, String address) {
        windowsPage.enterCompanyInfo(name, phone, address);
    }

    @When("user enters client details in Windows app: {string}, {string}, {string}")
    public void userEntersClientDetails(String name, String phone, String address) {
        windowsPage.enterClientInfo(name, phone, address);
    }

    @When("user adds a quote item in Windows app: width {string}, height {string}, quantity {string}, rate {string}")
    public void userAddsItem(String w, String h, String q, String r) {
        windowsPage.addItem(w, h, q, r);
    }

    @Then("the quotation summary in Windows app should show a updated total")
    public void verifyTotal() {
        windowsPage.verifyQuotationGenerated();
    }
}
