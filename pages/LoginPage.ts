// Import necessary Playwright components
import { Page, Locator } from '@playwright/test';

export class LoginPage {
  // Define the Page object
  readonly page: Page;

  // Define locators for various elements on the login page
  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly phoneNumberInput: Locator;
  readonly addressOneInput: Locator;
  readonly addressTwoInput: Locator;
  readonly pinCodeInput: Locator;
  readonly continentInput: Locator;

  // Constructor to initialize the page and locators
  constructor(page: Page) {
    this.page = page;
    // Initialize locators using XPath as in the original Java code
    this.firstNameInput = page.locator("//input[@placeholder='Your Name']");
    this.middleNameInput = page.locator("//input[@placeholder='Your Middle Name']");
    this.lastNameInput = page.locator("//input[@placeholder='Your Last Name']");
    this.phoneNumberInput = page.locator("//input[@placeholder='Phone Number']");
    this.addressOneInput = page.locator("//input[@placeholder='Your Address']");
    this.addressTwoInput = page.locator("//input[@placeholder='Your Address Two']");
    this.pinCodeInput = page.locator("//input[@placeholder='Your Pin Code']");
    this.continentInput = page.locator("//input[@placeholder='Asia']");
  }

  // Method to launch the URL
  async launchURL() {
    // Navigate to the specified URL
    await this.page.goto('https://testzenlabs.ie/general-information-form/');
  }

  // Method to enter First Name
  async enterFirstName(firstName: string) {
    // Fill the First Name input field
    await this.firstNameInput.fill(firstName);
  }

  // Method to enter Middle Name
  async enterMiddleName(middleName: string) {
    // Fill the Middle Name input field
    await this.middleNameInput.fill(middleName);
  }

  // Method to enter Last Name
  async enterLastName(lastName: string) {
    // Fill the Last Name input field
    await this.lastNameInput.fill(lastName);
  }

  // Method to enter Phone Number
  async enterPhoneNumber(phoneNumber: string) {
    // Fill the Phone Number input field
    await this.phoneNumberInput.fill(phoneNumber);
  }

  // Method to enter Address One
  async enterAddressOne(addressOne: string) {
    // Fill the Address One input field
    await this.addressOneInput.fill(addressOne);
  }

  // Method to enter Address Two
  async enterAddressTwo(addressTwo: string) {
    // Fill the Address Two input field
    await this.addressTwoInput.fill(addressTwo);
  }

  // Method to enter Pin Code
  async enterPinCode(pinCode: string) {
    // Fill the Pin Code input field
    await this.pinCodeInput.fill(pinCode);
  }

  // Method to enter Continent
  async enterContinent(continent: string) {
    // Fill the Continent input field
    await this.continentInput.fill(continent);
  }
}
