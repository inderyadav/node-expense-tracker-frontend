# Expense Tracker - Frontend

An Angular-based frontend application for managing and tracking daily expenses. The application provides a simple interface where users can log in and manage their expenses.

## 🚀 Features

* User login and authentication
* Expense dashboard
* Add new expenses
* View expense list
* Update expenses
* Delete expenses
* Logout functionality
* Integration with a Node.js and Express backend API

## 🛠 Tech Stack

* Angular
* TypeScript
* Angular HttpClient
* Angular Signals
* RxJS
* HTML & CSS

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/inderyadav/node-expense-tracker-frontend.git
cd node-expense-tracker-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the Backend API

Update the API URL in the environment file:

```text
src/environments/environment.ts
```

Example:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000'
};
```

Make sure the backend server is running before starting the frontend application.

### 4. Start the application

```bash
npm start
```

The application will be available at:

```text
http://localhost:4200
```

## 📁 Project Structure

```text
expense-frontend/
├── src/
│   ├── app/
│   ├── environments/
│   └── ...
├── angular.json
├── package.json
└── README.md
```

## 🔗 Backend Repository

This frontend application works with the Node.js and Express backend:

https://github.com/inderyadav/node-expense-tracker-backend

## 🚀 Future Improvements

* User registration screen
* Password encryption and improved authentication
* Expense categories and filtering
* Charts and expense analytics
* Responsive UI improvements
* Form validation and error handling

## 📄 License

This project was created for learning and practice purposes.
