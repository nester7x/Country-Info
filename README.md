# 🌍 Country Info App

An Angular 17 application that allows users to explore information about countries — including holidays and neighboring nations — using the [Nager.Date API](https://date.nager.at/swagger/index.html).

---

## 🚀 Features

- 🔍 Search countries by name
- 📅 View public holidays by year
- 🌐 Explore neighboring countries
- 📱 Responsive UI using **TailwindCSS** + **Angular Material**
- ⚡ Built with Angular 17 + SSR (Server-Side Rendering)
- 🧠 Environment variables managed via `.env` + `prebuild.js`

---

## 🏗️ Architecture Overview

The app follows a modular Angular architecture with clear separation of concerns:

src/
┣ app/
┃ ┣ layout/ # Main layout (header, content)
┃ ┣ pages/
┃ ┃ ┣ home/ # Home screen with search
┃ ┃ ┗ country/ # Country details page
┃ ┣ common/ # Constants, utils, shared code
┃ ┗ app-routing.module.ts
┣ environments/ # Environment configuration
┣ assets/ # Static files
┣ styles.scss # Global styles
┗ main.ts / main.server.ts

---

## ⚙️ Tech Stack

| Tool / Library | Purpose |
|----------------|----------|
| **Angular 17** | Core framework |
| **Angular Material** | UI components |
| **TailwindCSS** | Utility-first styling |
| **RxJS** | Reactive data handling |
| **Express** | SSR hosting |
| **dotenv** | Environment variables |
| **ESLint + Prettier** | Code quality and formatting |

---

## 🧩 Environment Variables

Create a `.env` file in the project root:

API_BASE=https://date.nager.at/api/v3

The prebuild.js script generates src/environments/environment.ts before building the project.

---

## 🛠️ Installation and running the app

# 1. Clone the repository
git clone https://github.com/your-username/country-info.git
cd country-info

# 2. Install dependencies
npm install

# 3. Build
npm run build

# 4. Development Server
npm start

Runs the app in development mode on http://localhost:4200.

---

## 🏗️ Build
This command:

Executes prebuild.js to generate environment.ts

Builds the production-ready Angular app

Output will be in the dist/ folder.
! Not the best practice, as you have to roll back the environment.ts file before every push to GitHub

---

🧪 Linting & Testing
# Run ESLint
npm run lint

🪶 Code Style

The project uses:

Prettier for consistent formatting (.prettierrc)

ESLint with Angular-specific rules (eslint.config.js)

TailwindCSS configured via .postcssrc.json and tailwind.config.js
