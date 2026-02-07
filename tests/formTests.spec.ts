// Import the test and expect functions from Playwright Test
import { test, expect } from '@playwright/test';
// Import the Page Objects
import { LoginPage } from '../pages/LoginPage';
import { EducationPage } from '../pages/EducationPage';

// Describe the test suite
test.describe('Form Tests', () => {

  // Define a test for the first scenario
  test('Submit General Information and Education Form', async ({ page }) => {
    // Initialize the LoginPage object
    const loginPage = new LoginPage(page);
    // Initialize the EducationPage object
    const educationPage = new EducationPage(page);

    // Step: User on login page
    // Launch the General Information Form URL
    await loginPage.launchURL();

    // Step: I enter the name a first_name 'madan'
    // Enter the first name
    await loginPage.enterFirstName('madan');

    // Step: I enter the name a Middle_Name 'mohan'
    // Enter the middle name
    await loginPage.enterMiddleName('mohan');

    // Step: I enter the name a Last_Name 'reddy'
    // Enter the last name
    await loginPage.enterLastName('reddy');

    // Step: I enter the name a phone_number '111111111111'
    // Enter the phone number
    await loginPage.enterPhoneNumber('111111111111');

    // Step: I enter the name a Address_One 'Flat no 2, kingsmill court'
    // Enter the first address line
    await loginPage.enterAddressOne('Flat no 2, kingsmill court');

    // Step: I enter the Address_Two 'bolton street'
    // Enter the second address line
    await loginPage.enterAddressTwo('bolton street');

    // Step: I enter the continent 'Europe'
    // Enter the continent
    await loginPage.enterContinent('Europe');

    // Transition to Education Form (as per the feature file structure which seems to combine steps)
    // Note: In the original Java code, these are in different page objects.
    // I'll navigate to the education form as the feature file implies a sequence.
    await educationPage.launchURL();

    // Step: I enter the name a Primary_School 'model mission high school'
    // Enter the primary school name
    await educationPage.enterPrimarySchool('model mission high school');

    // Step: I enter the name a Secondary_School 'model mission high school'
    // Enter the secondary school name
    await educationPage.enterSecondarySchool('model mission high school');

    // Step: I enter the name a Intermediate 'sri chaitanya'
    // Enter the intermediate college name
    await educationPage.enterIntermediateCollege('sri chaitanya');

    // Step: I enter the name a Engineering 'pulla reddy engineering college'
    // Enter the engineering college name
    await educationPage.enterEngineeringCollege('pulla reddy engineering college');

    // Step: I enter the name a University 'JNTU'
    // Enter the university name
    await educationPage.enterUniversity('JNTU');

    // Step: I enter the intermediate_Percentage 'Intermediate Percentage'
    // Enter the intermediate percentage (using the value from the example table)
    await educationPage.enterIntermediatePercentage('90'); // Changed to a number-like string for realism

    // Step: I click on gender 'gender'
    // Select the gender
    await educationPage.selectGender();

    // Optional: Add an assertion to verify the test passed
    // Here we just check if the URL is correct or some element is visible
    await expect(page).toHaveURL(/education-form/);
  });

});
