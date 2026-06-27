package com.pages;

import com.base.ActionClass;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Locator;

public class UPVCioPage {
    Page page;
    ActionClass actions;

    // Company Information Locators
    String companyNameInput = "//input[@placeholder='Company Name']";
    String companyPhoneInput = "//input[@placeholder='Company Phone Number']";
    String companyAddressInput = "(//textarea)[1]";

    // Client Information Locators
    String clientNameInput = "//input[@placeholder='Client Name']";
    String clientPhoneInput = "//input[@placeholder='Client Phone']";
    String clientAddressInput = "(//textarea)[2]";

    // Add Items Locators
    String widthInput = "//input[@placeholder='Width (mm) *']";
    String heightInput = "//input[@placeholder='Height (mm) *']";
    String quantityInput = "//input[@placeholder='Quantity *']";
    String rateInput = "//input[@placeholder='Rate per Sft *']";
    String addItemButton = "//button[text()='Add Item']";

    public UPVCioPage(Page page) {
        this.page = page;
        this.actions = new ActionClass(page);
    }

    public void launchURL() {
        page.navigate("https://upvcquotationgenerator.vercel.app/index.html");
        // Handle the 'Yes' button on load
        Locator yesButton = page.locator("//button[text()='Yes']");
        try {
            if (yesButton.isVisible()) {
                yesButton.click();
            }
        } catch (Exception e) {
            // Ignore if not found
        }
    }

    public void fillCompanyInfo(String name, String phone, String address) {
        actions.sendKeys(companyNameInput, name);
        actions.sendKeys(companyPhoneInput, phone);
        actions.sendKeys(companyAddressInput, address);
    }

    public void fillClientInfo(String name, String phone, String address) {
        actions.sendKeys(clientNameInput, name);
        actions.sendKeys(clientPhoneInput, phone);
        actions.sendKeys(clientAddressInput, address);
    }

    public void addItem(String width, String height, String qty, String rate) {
        actions.sendKeys(widthInput, width);
        actions.sendKeys(heightInput, height);
        // Clear quantity first if possible via actions or fill
        page.locator("xpath=" + quantityInput).fill(qty);
        actions.sendKeys(rateInput, rate);
        actions.click(addItemButton);
    }
}
