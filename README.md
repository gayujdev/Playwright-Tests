# Playwright Test Automation Framework

## 1. Project Overview

This repository contains automated UI tests developed using **Playwright with TypeScript**.

The project includes test scenarios for different web applications, test planning documents, and Playwright agent configuration files to support test planning, test generation and test maintenance workflows.

The objective is to demonstrate practical skills in:
- Browser automation using Playwright
- TypeScript-based test automation
- Test planning and scenario design
- Automated test execution and reporting
- Reusable test organisation
- Git and GitHub version control

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | Browser automation |
| TypeScript | Test scripting |
| Node.js | Runtime environment |
| npm | Package and dependency management |
| Visual Studio Code | Development environment |
| Git and GitHub | Version control |
| Playwright HTML Report | Test execution reporting |

## 3. Project Structure

```text
Playwright-Tests/
│
├── .github/
│   ├── agents/
│   │   ├── playwright-test-generator.agent.md
│   │   ├── playwright-test-healer.agent.md
│   │   └── playwright-test-planner.agent.md
│   │
│   └── workflows/
│
├── .vscode/
│   └── mcp.json
│
├── playwright-mcp/
│
├── Playwright-Tests/
│   ├── parbank/
│   ├── saucedemo/
│   └── README.md
│
├── spec/
│   ├── parabank-basic-operations.plan.md
│   └── saucedemo.plan.md
│
├── specs/
│
├── tests/
│   ├── parbank/
│   ├── saucedemo/
│   ├── example.spec.ts
│   └── seed.spec.ts
│
├── playwright-report/
├── test-results/
│
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.ts
```

*Note: The structure above follows the visible VS Code Explorer. Review the nested README and project folders to confirm their exact locations.*

## 4. Test Applications

### Parabank
Automated test scenarios for the Parabank web application.

Potential coverage areas include:
- User login
- Account operations
- Fund transfers
- Transaction validation

### SauceDemo
Automated test scenarios for the SauceDemo web application.

Potential coverage areas include:
- User authentication
- Product listing
- Product selection
- Shopping cart
- Checkout workflow

*The actual implemented scenarios should be documented as the test suite grows.*

## 5. Test Planning and AI Agents

The repository includes Markdown-based agent definitions and test planning documents.

### Playwright Agents

| Agent | Intended responsibility |
|---|---|
| Playwright Test Planner | Test planning and scenario preparation |
| Playwright Test Generator | Test generation |
| Playwright Test Healer | Test failure analysis and test maintenance |

### Test Planning Documents
- Parabank basic operations plan
- SauceDemo test plan

These documents support structured test design before automation.

## 6. Installation and Setup

### Prerequisites
- Node.js
- npm
- Visual Studio Code
- Git

### Clone the repository

```bash
git clone <YOUR-GITHUB-REPOSITORY-URL>
```

Navigate to the project directory:

```bash
cd Playwright-Tests
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## 7. Running Tests

Execute all Playwright tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run tests in debug mode:

```bash
npx playwright test --debug
```

Run a specific test file:

```bash
npx playwright test tests/example.spec.ts
```

*Adjust the file path if your test files are stored in another directory.*

## 8. Test Reports

After test execution, open the HTML report:

```bash
npx playwright show-report
```

The report provides details about test execution, including passed and failed tests.

## 9. Git Workflow

The project uses Git and GitHub for version control.

Typical workflow:

```bash
git add .
git commit -m "Add Playwright test scenarios"
git push origin main
```

## 10. Future Improvements

Planned enhancements:
- Expand Parabank and SauceDemo test coverage.
- Add reusable page objects and fixtures.
- Improve test data management.
- Configure automated execution using GitHub Actions.
- Integrate test reports into CI/CD.
- Extend AI-assisted test planning and test generation workflows.

## 11. Author

**QA Automation Portfolio**

Playwright | TypeScript | API Testing | UI Automation | Agile Testing | GitHub