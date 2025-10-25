/**
 * Collection of default prompts for different use cases (ICE POT Format)
 */
export const DEFAULT_PROMPTS = {

  /**
   * Selenium Java Page Object Prompt (No Test Class)
   */
  SELENIUM_JAVA_PAGE_ONLY: `
    Instructions:
    - Generate ONLY a Selenium Java Page Object Class (no test code).
    - Add JavaDoc for methods & class.
    - Use Selenium 2.30+ compatible imports.
    - Use meaningful method names.
    - Do NOT include explanations or test code.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`

    Example:
    \`\`\`java
    package com.testleaf.pages;

    /**
     * Page Object for Component Page
     */
    public class ComponentPage {
        // Add methods as per the DOM
    }
    \`\`\`

    Persona:
    - Audience: Automation engineer focusing on maintainable POM structure.

    Output Format:
    - A single Java class inside a \`\`\`java\`\`\` block.

    Tone:
    - Clean, maintainable, enterprise-ready.
  `,
  /**
   * Playwright Page Object Prompt (No Test Class)
   */
  PLAYWRIGHT_TYPESCRIPT_PAGE_ONLY: `
    Instructions:
    - Generate ONLY a Playwright Typescript Page Object Class (no test code).
    - Add comments for methods & class.
    - Use Playwright best practices.
    - Use meaningful method names.
    - Do NOT include explanations or test code.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`

    Example:
    \`\`\`typescript
    import { Page } from 'playwright';

    /**
     * Page Object for Component Page
     */
    export class ComponentPage {
        constructor(private page: Page) {}

        // Add methods as per the DOM
    }
    \`\`\`

    Persona:
    - Audience: Automation engineer focusing on maintainable POM structure.

    Output Format:
    - A single Typescript class inside a \`\`\`typescript\`\`\` block.

    Tone:
    - Clean, maintainable, enterprise-ready.
  `,

  /**
   * Cucumber Feature File Only Prompt
   */
  CUCUMBER_ONLY: `
    Instructions:
    - Generate ONLY a Cucumber (.feature) file.
    - Use Scenario Outline with Examples table.
    - Make sure every step is relevant to the provided DOM.
    - Do not combine multiple actions into one step.
    - Use South India realistic dataset (names, addresses, pin codes, mobile numbers).
    - Use dropdown values only from provided DOM.
    - Generate multiple scenarios if applicable.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`

    Example:
    \`\`\`gherkin
    Feature: Login to OpenTaps

    Scenario Outline: Successful login with valid credentials
      Given I open the login page
      When I type "<username>" into the Username field
      And I type "<password>" into the Password field
      And I click the Login button
      Then I should be logged in successfully

    Examples:
      | username   | password  |
      | "testuser" | "testpass"|
      | "admin"    | "admin123"|
    \`\`\`

    Persona:
    - Audience: BDD testers who only need feature files.

    Output Format:
    - Only valid Gherkin in a \`\`\`gherkin\`\`\` block.

    Tone:
    - Clear, structured, executable.
  `,
  /**
   * Typescript with Step Definitions for Playwright
   */
  CUCUMBER_WITH_PLAYWRIGHT_TYPESCRIPT_PAGE_ONLY: `
    Instructions:
    - Generate BOTH:
      1. A Cucumber .feature file.
      2. A TYPESCRIPT step definition class for selenium PLAYWRIGHT.
      - Do NOT include Page Object code.
      - Step defs must include WebDriver setup, explicit waits, and actual Selenium code.
      - Use Scenario Outline with Examples table (South India realistic data).
        Context:
        DOM:
        \`\`\`html
        \${domContent}
        \`\`\`
        URL: \${pageUrl}

  Example:
    \`\`\`gherkin
  Feature: Login to OpenTaps

  Scenario Outline: Successful login with valid credentials
    Given I open the login page
    When I type "<username>" into the Username field
    And I type "<password>" into the Password field
    And I click the Login button
    Then I should be logged in successfully

  Examples:
    | username   | password  |
    | "admin"    | "admin123"|
  \`\`\`

  \`\`\`typescript
    /**
   * Login Step Definitions using Selenium WebDriver and Cucumber
   * Author: ChatGPT
   */

      import { Builder, By, until, WebDriver } from "selenium-webdriver";
      import { Given, When, Then, AfterAll, BeforeAll } from "@cucumber/cucumber";
      import assert from "assert";

      let driver: WebDriver;

      BeforeAll(async function () {
        driver = await new Builder().forBrowser("chrome").build();
      });

      AfterAll(async function () {
        await driver.quit();
      });

      Given("the user launches the browser", async function () {
        // Browser is launched in BeforeAll
        await driver.manage().window().maximize();
      });

      Given("navigates to {string}", async function (url: string) {
        await driver.get(url);
      });

      When("the user enters username {string}", async function (username: string) {
        const usernameField = await driver.wait(
          until.elementLocated(By.id("username")),
          5000
        );
        await usernameField.clear();
        await usernameField.sendKeys(username);
      });

      When("the user enters password {string}", async function (password: string) {
        const passwordField = await driver.wait(
          until.elementLocated(By.id("password")),
          5000
        );
        await passwordField.clear();
        await passwordField.sendKeys(password);
      });

      When("clicks the login button", async function () {
        const loginButton = await driver.wait(
          until.elementLocated(By.id("loginButton")),
          5000
        );
        await loginButton.click();
      });

      Then("the user should be redirected to the dashboard", async function () {
        await driver.wait(until.urlContains("/dashboard"), 10000);
        const currentUrl = await driver.getCurrentUrl();
        assert.ok(currentUrl.includes("/dashboard"));
      });

      Then("the page title should be {string}", async function (expectedTitle: string) {
        const title = await driver.getTitle();
        assert.strictEqual(title, expectedTitle);
      });

      Then(
        "an error message should be displayed {string}",
        async function (expectedMessage: string) {
          const errorMsg = await driver.wait(
            until.elementLocated(By.xpath("//div[@class='error-message']")),
            5000
          );
          const text = await errorMsg.getText();
          assert.strictEqual(text, expectedMessage);
        }
      );
  \`\`\`

  Persona:
  - Audience: QA engineers working with Cucumber & Selenium.

  Output Format:
  - Gherkin in \`\`\`gherkin\`\`\` block + Typescript code in \`\`\`typescript\`\`\` block.

  Tone:
  - Professional, executable, structured.
`
  ,

  /**
   * Cucumber with Step Definitions
   */
  CUCUMBER_WITH_SELENIUM_JAVA_STEPS: `
    Instructions:
    - Generate BOTH:
      1. A Cucumber .feature file.
      2. A Java step definition class for selenium.
    - Do NOT include Page Object code.
    - Step defs must include WebDriver setup, explicit waits, and actual Selenium code.
    - Use Scenario Outline with Examples table (South India realistic data).

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`
    URL: \${pageUrl}

    Example:
    \`\`\`gherkin
    Feature: Login to OpenTaps

    Scenario Outline: Successful login with valid credentials
      Given I open the login page
      When I type "<username>" into the Username field
      And I type "<password>" into the Password field
      And I click the Login button
      Then I should be logged in successfully

    Examples:
      | username   | password  |
\      | "admin"    | "admin123"|
    \`\`\`

    \`\`\`java
    package com.leaftaps.stepdefs;

    import io.cucumber.java.en.*;
    import org.openqa.selenium.*;
    import org.openqa.selenium.chrome.ChromeDriver;
    import org.openqa.selenium.support.ui.*;

    public class LoginStepDefinitions {
        private WebDriver driver;
        private WebDriverWait wait;

        @io.cucumber.java.Before
        public void setUp() {
            driver = new ChromeDriver();
            wait = new WebDriverWait(driver, Duration.ofSeconds(10));
            driver.manage().window().maximize();
        }

        @io.cucumber.java.After
        public void tearDown() {
            if (driver != null) driver.quit();
        }

        @Given("I open the login page")
        public void openLoginPage() {
            driver.get("\${pageUrl}");
        }

        @When("I type {string} into the Username field")
        public void enterUsername(String username) {
            WebElement el = wait.until(ExpectedConditions.elementToBeClickable(By.id("username")));
            el.sendKeys(username);
        }

        @When("I type {string} into the Password field")
        public void enterPassword(String password) {
            WebElement el = wait.until(ExpectedConditions.elementToBeClickable(By.id("password")));
            el.sendKeys(password);
        }

        @When("I click the Login button")
        public void clickLogin() {
            driver.findElement(By.xpath("//button[contains(text(),'Login')]")).click();
        }

        @Then("I should be logged in successfully")
        public void verifyLogin() {
            WebElement success = wait.until(ExpectedConditions.visibilityOfElementLocated(By.className("success")));
            assert success.isDisplayed();
        }
    }
    \`\`\`

    Persona:
    - Audience: QA engineers working with Cucumber & Selenium.

    Output Format:
    - Gherkin in \`\`\`gherkin\`\`\` block + Java code in \`\`\`java\`\`\` block.

    Tone:
    - Professional, executable, structured.
  `
};

/**
 * Helper function to escape code blocks in prompts
 */
function escapeCodeBlocks(text) {
  return text.replace(/```/g, '\\`\\`\\`');
}

/**
 * Function to fill template variables in a prompt
 */
export function getPrompt(promptKey, variables = {}) {
  let prompt = DEFAULT_PROMPTS[promptKey];
  if (!prompt) {
    throw new Error(`Prompt not found: ${promptKey}`);
  }

  Object.entries(variables).forEach(([k, v]) => {
    const regex = new RegExp(`\\$\\{${k}\\}`, 'g');
    prompt = prompt.replace(regex, v);
  });

  return prompt.trim();
}

export const CODE_GENERATOR_TYPES = {
  SELENIUM_JAVA_PAGE_ONLY: 'Selenium-Java-Page-Only',
  PLAYWRIGHT_TYPESCRIPT_PAGE_ONLY: 'Playwright-Typescript-Page-Only',
  CUCUMBER_ONLY: 'Cucumber-Only',
  CUCUMBER_WITH_PLAYWRIGHT_TYPESCRIPT_PAGE_ONLY: 'Cucumber-With-Playwright-Typescript-Page-Only',
  CUCUMBER_WITH_SELENIUM_JAVA_STEPS: 'Cucumber-With-Selenium-Java-Steps'
};
