# Income & Expense Tracker

A responsive, browser-based **Income & Expense Tracker** built using **HTML5, CSS3, and Vanilla JavaScript (ES6+)**. This application helps students and users track their daily income and spending, view their real-time balance, and persist data locally in the browser.

## Live Demo
- **Live Link:** https://nandnigoel.github.io/expenseTracker/ *(Deploy karne ke baad apna exact GitHub Pages link yahan update kar dena)*

## Features
- **Add Transactions:** Record entries with a description, amount (₹), type (Income/Expense), category (Food, Rent, Salary, Other), and date.
- **Instant Summary Cards:** Automatically calculates and updates **Total Balance**, **Total Income**, and **Total Expenses** using ES6 array methods (`.filter()` and `.reduce()`).
- **Visual Distinction:** Income entries are highlighted in **green** (`+₹`) and expense entries in **red** (`-₹`) for quick readability.
- **Delete Transactions:** Remove any individual entry with a single click, instantly recalculating the summary.
- **Form Validation:** Prevents empty submissions and negative/zero amounts with clear inline error messages.
- **Empty State:** Displays a friendly message when no transactions are recorded.
- **Persistent Storage (`localStorage`):** Saves all transactions in the browser so data remains intact even after reloading the page.
- **Responsive Design:** Adapts cleanly across mobile, tablet, and desktop screens using CSS Grid, Flexbox, and media queries.

## Screenshots
*(Apni screenshots folder mein save karke yahan path add kar dena, jaise:)*
- **Desktop View:** `![Desktop Screenshot](./screenshots/desktop.png)`
- **Mobile View:** `![Mobile Screenshot](./screenshots/mobile.png)`

## Folder Structure
```text
expenseTracker/
├── index.html   # Semantic HTML5 markup and accessible form
├── style.css    # Responsive styling, Flexbox/Grid layout, and visual states
├── script.js    # DOM manipulation, ES6+ logic, validation, and localStorage
└── README.md    # Project documentation