# TradeX Frontend

TradeX is a high-performance trading platform frontend built with modularity and efficiency in mind. This repository contains the UI components and build logic for the TradeX ecosystem.

## 🚀 Tech Stack

- **Templating:** [EJS](https://ejs.co/) for dynamic HTML generation.
- **Build System:** [Jake](https://jakejs.com/) JavaScript build tool.
- **Testing:** [Mocha](https://mochajs.org/) for unit and integration testing.
- **Bundling:** Browserify & UglifyJS for asset optimization.
- **Linting:** ESLint for code quality.

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14.x or higher recommended)
- npm (v6.x or higher)

## 📦 Installation

1. Clone the repository:
   ```bash
   git clone <https://github.com/nikitatri/TradeX>
   cd TradeX/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## 🏗️ Build and Development

The project uses **Jake** to manage build tasks. You can run these tasks using `npx jake`.

- **Full Build:** Lints, cleans, and optimizes files for production.
  ```bash
  npx jake build
  ```
- **Linting:** Run code quality checks.
  ```bash
  npx jake lint
  ```
- **Testing:** Run the Mocha test suite.
  ```bash
  npx jake test
  ```
- **Documentation:** Generate API documentation.
  ```bash
  npx jake doc
  ```

## ⚖️ License

Copyright © 2024 TradeX. All rights reserved.