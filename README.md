# TypeScript Expense Tracker

A modern, type-safe expense tracking application built with TypeScript and Vite. This application allows users to manage their personal finances by tracking income and expenses, viewing real-time statistics, and filtering transactions.

## 🚀 Features

- **Transaction Management:** Add income and expense entries with descriptions, amounts, categories, and dates.
- **Real-time Statistics:** Automatically calculates Total Balance, Total Income, and Total Expenses.
- **Data Persistence:** Saves all transactions to the browser's Local Storage, ensuring data is not lost on refresh.
- **Search & Filter:** Filter transactions dynamically by description or category.
- **Responsive UI:** Clean and responsive interface with toast notifications for user feedback.
- **Type Safety:** Built with strict TypeScript for robust code quality.

## 📂 Project Structure

```
src/
├── main.ts         # Application entry point and coordinator
├── storage.ts      # Handles LocalStorage operations (save/load)
├── types.ts        # TypeScript interfaces and types (Expense, Category)
├── ui.ts           # DOM manipulation, rendering, and UI updates
├── utils.ts        # Helper functions (currency/date formatting)
└── style.css       # Global styles
```

## 🛠 How It Works

The core logic of the application resides in `src/main.ts`, which acts as the central coordinator connecting the data layer (`storage.ts`), the data model (`types.ts`), and the presentation layer (`ui.ts`).

### The Coordinator: `src/main.ts`

`main.ts` is responsible for initializing the application and managing the state. Here is a breakdown of its workflow:

1.  **Initialization:**
    - It selects necessary DOM elements (form inputs, buttons, containers).
    - It sets default values (e.g., today's date) using helpers from `utils.ts`.
    - It loads existing data from Local Storage using `loadExpenses()` from `storage.ts`.

2.  **State Management:**
    - Maintains an in-memory array `expenses: Expense[]` which serves as the single source of truth for the session.

3.  **Event Handling:**
    - **Form Submission:** Listens for the `submit` event on the expense form. It validates the input, creates a new `Expense` object, adds it to the state, and triggers a save and render cycle.
    - **Search/Filtering:** Listens for `input` events on the search bar to filter the displayed list without modifying the underlying data.
    - **Deletion:** Passes a `handleDelete` callback to the UI renderer, allowing specific transactions to be removed by ID.

4.  **UI Updates:**
    - Calls `updateStats(expenses)` to recalculate and display financial totals.
    - Calls `renderTable(expenses)` to refresh the transaction list.
    - Uses `showToast()` to provide visual feedback (success/error messages).

### Data Flow

```mermaid
graph TD
    UserAction(User Input) --> Main[main.ts]
    Main -->|Create/Delete| State[State (expenses array)]
    State -->|Save| Storage[storage.ts / LocalStorage]
    Storage -->|Load| State
    State -->|Pass Data| UI[ui.ts]
    UI -->|Render| DOM[HTML Interface]
```

### Module Breakdown

-   **`src/storage.ts`**: Encapsulates `localStorage` logic. It handles JSON serialization/deserialization and error handling for corrupt data.
-   **`src/ui.ts`**: Strictly handles DOM updates. It receives data and renders the HTML table rows, updates the summary cards, and manages toast notifications. It remains stateless.
-   **`src/utils.ts`**: Pure functions for formatting currency (USD) and dates, ensuring consistent display formats across the app.
-   **`src/types.ts`**: Defines the shape of data, ensuring that an `Expense` object always has an `id`, `description`, `amount`, `category`, and `date`.

## 💻 Setup & Usage

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Run Development Server:**
    ```bash
    npm run dev
    ```
    The app will be available at `http://localhost:5173`.

3.  **Build for Production:**
    ```bash
    npm run build
    ```

## 🔧 Technologies

-   **Language:** TypeScript
-   **Bundler:** Vite
-   **Styling:** CSS / PostCSS
