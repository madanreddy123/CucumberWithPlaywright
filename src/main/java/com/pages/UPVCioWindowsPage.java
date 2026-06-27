package com.pages;

import io.appium.java_client.windows.WindowsDriver;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;
import org.testng.Assert;

public class UPVCioWindowsPage {
    private WindowsDriver driver;

    // Locators using AccessibilityId (commonly used in WinAppDriver)
    private By companyName = By.name("Company Name");
    private By companyPhone = By.name("Company Phone Number");
    private By companyAddress = By.xpath("//Edit[contains(@Name, 'Company Address')]");

    private By clientName = By.name("Client Name");
    private By clientPhone = By.name("Client Phone");
    private By clientAddress = By.xpath("//Edit[contains(@Name, 'Client Address')]");

    private By width = By.name("Width (mm) *");
    private By height = By.name("Height (mm) *");
    private By quantity = By.name("Quantity *");
    private By rate = By.name("Rate per Sft *");
    private By addItemBtn = By.name("Add Item");

    private By grandTotal = By.xpath("//Text[contains(@Name, 'Grand Total')]/following-sibling::Text");

    public UPVCioWindowsPage(WindowsDriver driver) {
        this.driver = driver;
    }

    public void enterCompanyInfo(String name, String phone, String address) {
        driver.findElement(companyName).sendKeys(name);
        driver.findElement(companyPhone).sendKeys(phone);
        driver.findElement(companyAddress).sendKeys(address);
    }

    public void enterClientInfo(String name, String phone, String address) {
        driver.findElement(clientName).sendKeys(name);
        driver.findElement(clientPhone).sendKeys(phone);
        driver.findElement(clientAddress).sendKeys(address);
    }

    public void addItem(String w, String h, String q, String r) {
        driver.findElement(width).sendKeys(w);
        driver.findElement(height).sendKeys(h);
        WebElement qtyElem = driver.findElement(quantity);
        qtyElem.clear();
        qtyElem.sendKeys(q);
        driver.findElement(rate).sendKeys(r);
        driver.findElement(addItemBtn).click();
    }

    public void verifyQuotationGenerated() {
        String total = driver.findElement(grandTotal).getText();
        Assert.assertNotEquals(total, "0.00", "Quotation total should be updated from zero.");
    }
}
