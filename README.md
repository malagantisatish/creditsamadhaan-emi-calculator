# Loan EMI Calculator

A responsive Loan EMI Calculator built using **React, TypeScript, Vite, and Tailwind CSS**. It allows users to calculate their monthly EMI, total interest payable, and total loan repayment based on the loan amount, annual interest rate, and loan tenure.

## Features

- **Loan Amount:** Enter the required loan principal amount.
- **Interest Rate:** Enter the annual interest rate.
- **Loan Tenure:** Specify the loan duration in years.
- **Monthly EMI:** Calculate the monthly instalment.
- **Total Interest:** Display the total interest payable.
- **Total Payment:** Display the total repayment amount, including principal and interest.
- **Input Validation:** Validate user inputs and display appropriate error messages.
- **Reusable Components:** Maintain a clean and reusable component structure.
- **Responsive UI:** Designed for desktop, tablet, and mobile devices.

## Tech Stack

- React.js
- TypeScript
- Vite
- Tailwind CSS

## Project Structure

```text
src/
│
├── components/
│   ├── input/
│   │   └── Input.tsx
│   │
│   └── widgets/
│       └── CalcResult.tsx
│
├── emiCalculator/
│   └── EmiCal.tsx
│
├── utils/
│   └── commonFunction.ts
│
├── App.tsx
├── main.tsx
└── index.css
```

## Folder Responsibilities

### 1. components

Contains global and reusable UI components used throughout the application.

- **inputs:** Reusable input component with support for labels, suffixes, disabled states, and validation error messages.
- **widgets:** Reusable components for displaying calculated results.

### 2. emiCalculator

Contains `EmiCal.tsx`, which handles the EMI Calculator UI, user interactions, input management, and displaying calculation results.

### 3. utils

Contains common utility functions. The EMI calculation logic is maintained separately from the UI components to improve reusability and maintainability.

## EMI Calculation Formula

The calculator uses the standard reducing-balance EMI formula:

\[
EMI = \frac{P \times R \times (1+R)^N}{(1+R)^N-1}
\]

Where:

- `P` = Principal loan amount
- `R` = Monthly interest rate (Annual interest rate / 12 / 100)
- `N` = Total number of monthly instalments (Tenure in years × 12)

**Total Payment:**

```text
Total Payment = Monthly EMI × Total Months
```

**Total Interest:**

```text
Total Interest = Total Payment - Principal Amount
```

## Getting Started

### 1. Clone the repository

```bash
git clone <your-github-repository-url>
```

### 2. Navigate to the project directory

```bash
cd loan-emi-calculator
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## Build for Production

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Author

**Satish Malaganti**

Frontend Developer | React.js | TypeScript
