# React Component Development Assignment

This project is a solution to the UI Components assignment for Uzence Design Studio. It features two fully functional and reusable React components: a versatile `InputField` and a feature-rich `DataTable`. The project is built with a modern tech stack and a modular architecture to demonstrate a scalable development approach.

### 📜 Assignment Deliverables

* Two working React components: `InputField` and `DataTable`.

* A simple demo/example usage page (`App.tsx`).

* Basic documentation for the components using Storybook.

* A clean and well-structured GitHub repository.

---

## ✨ Features

### `InputField` Component

A flexible and customizable text input component that supports various states and styling variants.

* **States:** `disabled`, `invalid` (with an `errorMessage`).

* **Variants:** `filled`, `outlined`, `ghost`.

* **Sizes:** `small` (`sm`), `medium` (`md`), `large` (`lg`).

* **Optional Features:** A clear button and a password visibility toggle.

* **Typing:** Strongly typed with TypeScript interfaces.

### `DataTable` Component

A data table component with core functionality to display, sort, and select data.

* **Core Functionality:** Displays tabular data dynamically.

* **Interactions:**

  * Column sorting (asc/desc).

  * Row selection (single and multiple).

* **States:** Loading state with a spinner and an empty state message.

* **Typing:** Generic typing `<T>` for reusability with any data structure.

---

## 💻 Tech Stack

* **Framework:** [React](https://react.dev/)

* **Language:** [TypeScript](https://www.typescriptlang.org/)

* **Styling:** [Tailwind CSS](https://tailwindcss.com/) (using default configuration)

* **Build Tool:** [Vite](https://vitejs.dev/)

* **Documentation:** [Storybook](https://storybook.js.org/)

---

## 📂 Project Structure

The project follows a standard and logical folder structure to keep components, assets, and pages organized.
```

frontend-assn/
├── src/
│   ├── components/
│   │   ├── InputField.tsx       # InputField component code
│   │   ├── InputField.stories.tsx # Storybook stories for InputField
│   │   ├── DataTable.tsx        # DataTable component code
│   │   └── DataTable.stories.tsx  # Storybook stories for DataTable
│   ├── App.tsx                    # The main demo application
│   └── index.css                  # Global styles (includes Tailwind directives)
├── .storybook/
├── package.json
└── README.md

```

---

## 🚀 Getting Started

Follow these steps to set up the project locally.

1.  **Clone the repository:**

    ```
    git clone https://github.com/Shewale41/uzence-frontend-assignment
    cd frontend-assn
    ```

2.  **Install dependencies:**

    ```
    npm install
    ```

3.  **Run the demo application:**

    ```
    npm run dev
    ```

    This will start the Vite development server. You can view the demo at `http://localhost:5173/`.

4.  **Run Storybook:**

    ```
    npm run storybook
    ```

    This will launch Storybook at `http://localhost:6006/`, where you can view and interact with each component in isolation.

---

## 📄 Component Documentation & Code Explanation

### `InputField.tsx`

This component is a text input built to be highly configurable.

* **Props:** The component accepts props defined by the `InputFieldProps` interface, including `value`, `label`, `variant`, `size`, and various state-related props (`invalid`, `disabled`, etc.).

* **Logic:**

  * It uses `useState` to manage the password visibility toggle.

  * The clear button is conditionally rendered based on the `value` prop.

  * Class names are dynamically applied using string templates based on the `variant`, `size`, and state props to apply the correct Tailwind styles.

### `DataTable.tsx`

This component is a generic table that can display any data that matches the provided `columns` prop.

* **Props:** The `DataTableProps` interface defines props for the `data` array, `columns` configuration, and state props (`loading`, `selectable`).

* **Logic:**

  * It uses `useState` to manage the sorting key, sorting direction, and selected rows.

  * The data is sorted in memory using the native `Array.sort()` method, which is triggered when a sortable column header is clicked.

  * Conditional rendering is used to display the loading spinner or an empty state message when the data is not available.

  * Row selection logic handles both single row clicks and a "select all" checkbox.

---

## 🌐 Live Demos

* **Live Demo (Vercel/Netlify):** https://uzence-frontend-assignment-three.vercel.app


---

## 💡 My Approach and Future Improvements

My primary goal was to create components that are not only functional but also modular and easy to maintain. I used TypeScript to ensure strong typing and minimize bugs, and Tailwind CSS for rapid, utility-first styling.

**Potential Future Improvements:**

* **Accessibility (A11y):** Add more comprehensive ARIA attributes and keyboard navigation support.

* **Testing:** Expand the test suite with more unit and integration tests using tools like Jest and React Testing Library.

* **Customization:** Allow for more advanced customization, such as custom renderers for table cells or different icon sets.

* **Pagination:** Implement client-side or server-side pagination for large datasets in the `DataTable`.
