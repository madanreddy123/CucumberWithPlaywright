// Import necessary Playwright components
import { Page, Locator } from '@playwright/test';

export class EducationPage {
  // Define the Page object
  readonly page: Page;

  // Define locators for various elements on the education page
  readonly primarySchoolInput: Locator;
  readonly secondarySchoolInput: Locator;
  readonly intermediateCollegeInput: Locator;
  readonly engineeringCollegeInput: Locator;
  readonly universityInput: Locator;
  readonly intermediatePercentageInput: Locator;
  readonly genderRadioButton: Locator;

  // Constructor to initialize the page and locators
  constructor(page: Page) {
    this.page = page;
    // Initialize locators using XPath as in the original Java code
    this.primarySchoolInput = page.locator("//input[@placeholder='Primary School Name']");
    this.secondarySchoolInput = page.locator("//input[@placeholder='Secondary School Name']");
    this.intermediateCollegeInput = page.locator("//input[@placeholder='Intermediate College Name']");
    this.engineeringCollegeInput = page.locator("//input[@placeholder='Engineering College Name']");
    this.universityInput = page.locator("//input[@placeholder='University Name']");
    this.intermediatePercentageInput = page.locator("//input[@placeholder='Intermediate Percentage']");
    // Gender radio button (selecting the first one based on ID as in the original code)
    this.genderRadioButton = page.locator("//input[@id='profession-0']");
  }

  // Method to launch the Education Form URL
  async launchURL() {
    // Navigate to the specified URL
    await this.page.goto('https://testzenlabs.ie/education-form/');
  }

  // Method to enter Primary School Name
  async enterPrimarySchool(schoolName: string) {
    // Fill the Primary School input field
    await this.primarySchoolInput.fill(schoolName);
  }

  // Method to enter Secondary School Name
  async enterSecondarySchool(schoolName: string) {
    // Fill the Secondary School input field
    await this.secondarySchoolInput.fill(schoolName);
  }

  // Method to enter Intermediate College Name
  async enterIntermediateCollege(collegeName: string) {
    // Fill the Intermediate College input field
    await this.intermediateCollegeInput.fill(collegeName);
  }

  // Method to enter Engineering College Name
  async enterEngineeringCollege(collegeName: string) {
    // Fill the Engineering College input field
    await this.engineeringCollegeInput.fill(collegeName);
  }

  // Method to enter University Name
  async enterUniversity(universityName: string) {
    // Fill the University Name input field
    await this.universityInput.fill(universityName);
  }

  // Method to enter Intermediate Percentage
  async enterIntermediatePercentage(percentage: string) {
    // Click the field first as per original logic (though maybe not strictly necessary)
    await this.intermediatePercentageInput.click();
    // Fill the percentage
    await this.intermediatePercentageInput.fill(percentage);
    // Press Enter to confirm
    await this.intermediatePercentageInput.press('Enter');
  }

  // Method to click Gender radio button
  async selectGender() {
    // Click the gender radio button
    await this.genderRadioButton.click();
  }
}
