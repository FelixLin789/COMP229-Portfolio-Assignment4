function submitSignIn(email, password) {
  cy.visit("/signin");
  cy.get('input[name="email"]').type(email, { log: false });
  cy.get('input[name="password"]').type(password, { log: false });
  cy.intercept("POST", "/auth/signin").as("signIn");
  cy.get("form").contains("button", "Sign In").click();
  cy.wait("@signIn").its("response.statusCode").should("eq", 200);
}

describe("Portfolio in a browser", () => {
  after(() => {
    cy.screenshot("04-suite-results", { capture: "runner" });
  });

  it("loads public pages and the project and education APIs", () => {
    cy.visit("/");
    cy.contains("h1", "Wenbo Lin").should("be.visible");
    cy.contains("main a", "About Me").click();
    cy.location("pathname").should("eq", "/about");
    cy.get(".profile-photo").should(($image) => {
      expect($image[0].naturalWidth).to.be.greaterThan(0);
    });
    cy.contains("a", "View My Resume").should("have.attr", "href", "/Wenbo_Lin_Resume.pdf");
    cy.screenshot("01-public-about-page", { capture: "runner" });

    cy.intercept("GET", "/api/projects").as("projects");
    cy.contains("nav a", "Projects").click();
    cy.wait("@projects").its("response.statusCode").should("eq", 200);
    cy.contains("h1", "Projects").should("be.visible");

    cy.intercept("GET", "/api/qualifications").as("education");
    cy.visit("/education");
    cy.wait("@education").its("response.statusCode").should("eq", 200);
    cy.contains("h1", "Education & Qualifications").should("be.visible");
    cy.viewport(390, 844);
    cy.contains("nav a", "Contact Me").click();
    cy.contains("h2", "Contact Information").should("be.visible");
    cy.contains("h2", "Saved Contacts").should("not.exist");
    cy.window().then((win) => {
      expect(win.document.documentElement.scrollWidth).to.be.at.most(win.innerWidth);
    });
  });

  it("registers a visitor, signs in and keeps private records restricted", () => {
    const email = `cypress-${Date.now()}@example.test`;
    const password = "local-cypress-test-password";
    cy.visit("/signup");
    cy.get('input[name="name"]').type("Cypress Visitor");
    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type(password, { log: false });
    cy.get('input[name="confirmPassword"]').type(password, { log: false });
    cy.intercept("POST", "/api/users").as("signUp");
    cy.get("form").contains("button", "Sign Up").click();
    cy.wait("@signUp").its("response.statusCode").should("eq", 201);
    cy.contains("Account created successfully!").should("be.visible");

    submitSignIn(email, password);
    cy.contains("Welcome back, Cypress Visitor (user)!").should("be.visible");
    cy.reload();
    cy.contains("nav", "Cypress Visitor").should("be.visible");
    cy.screenshot("02-visitor-signed-in", { capture: "runner" });

    cy.window().then((win) => {
      const { token } = JSON.parse(win.localStorage.getItem("portfolio_auth"));
      const headers = { Authorization: `Bearer ${token}` };
      cy.request({ url: "/api/contacts", headers, failOnStatusCode: false, log: false })
        .its("status").should("eq", 403);
      cy.request({ url: "/api/users", headers, failOnStatusCode: false, log: false })
        .its("status").should("eq", 403);
    });

    cy.contains("nav button", "Sign Out").click();
    cy.contains("You have signed out.").should("be.visible");
    cy.contains("nav a", "Sign In").should("be.visible");
  });

  it("creates, updates and removes a saved contact as an administrator", () => {
    const lastName = `Contact-${Date.now()}`;
    const contactName = `Cypress ${lastName}`;
    cy.env(["qaAdminEmail", "qaAdminPassword"], { log: false }).then(({ qaAdminEmail, qaAdminPassword }) => {
      expect(Boolean(qaAdminEmail && qaAdminPassword), "QA admin configured").to.equal(true);
      submitSignIn(qaAdminEmail, qaAdminPassword);
    });
    cy.contains("nav", "Portfolio Admin").should("be.visible");
    cy.contains("nav a", "Contact Me").click();
    cy.contains("h2", "Add New Contact").should("be.visible");
    cy.get('input[name="firstname"]').type("Cypress");
    cy.get('input[name="lastname"]').type(lastName);
    cy.get('input[name="email"]').type("contact@example.test");
    cy.get('textarea[name="message"]').type("Created by the Assignment 4 Cypress test.");
    cy.intercept("POST", "/api/contacts").as("createContact");
    cy.contains("button", "Save Contact").click();
    cy.wait("@createContact").its("response.statusCode").should("eq", 201);
    cy.contains("Contact saved to database successfully.").should("be.visible");
    cy.reload();
    cy.contains("article", contactName).should("be.visible");

    cy.contains("article", contactName).contains("button", "Edit").click();
    cy.get('textarea[name="message"]').clear().type("Updated by Cypress.");
    cy.intercept("PUT", "/api/contacts/*").as("updateContact");
    cy.contains("button", "Update Contact").click();
    cy.wait("@updateContact").its("response.statusCode").should("eq", 200);
    cy.contains("article", contactName).should("contain.text", "Updated by Cypress.");
    cy.screenshot("03-administrator-updated-contact", { capture: "runner" });

    cy.on("window:confirm", () => true);
    cy.intercept("DELETE", "/api/contacts/*").as("deleteContact");
    cy.contains("article", contactName).contains("button", "Delete").click();
    cy.wait("@deleteContact").its("response.statusCode").should("eq", 200);
    cy.contains("Contact deleted successfully.").should("be.visible");
    cy.contains("article", contactName).should("not.exist");
  });
});
