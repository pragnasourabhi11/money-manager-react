import { useState } from 'react';
import Login from './Login';
import Register from './Register';
import Navbar from './Navbar';
import Dashboard from './Dashboard';
import AddExpense from './AddExpense';
import AddIncome from './AddIncome';
import Budget from './Budget';
import Reports from './Reports';
import Profile from './Profile';

// Dummy initial data
var initialTransactions = [
  { id: 1, type: 'income', amount: 50000, source: 'Salary', category: 'Salary', date: '2026-04-01', description: 'Monthly salary' },
  { id: 2, type: 'expense', amount: 3500, category: 'Food', date: '2026-04-03', description: 'Groceries and dining' },
  { id: 3, type: 'expense', amount: 1200, category: 'Travel', date: '2026-04-05', description: 'Metro pass' },
  { id: 4, type: 'expense', amount: 2800, category: 'Bills', date: '2026-04-07', description: 'Electricity bill' },
  { id: 5, type: 'expense', amount: 4500, category: 'Shopping', date: '2026-04-10', description: 'New clothes' },
  { id: 6, type: 'income', amount: 15000, source: 'Freelance', category: 'Freelance', date: '2026-04-12', description: 'Web project payment' },
  { id: 7, type: 'expense', amount: 800, category: 'Entertainment', date: '2026-04-14', description: 'Movie tickets' },
  { id: 8, type: 'expense', amount: 1500, category: 'Food', date: '2026-04-15', description: 'Restaurant dinner' },
  { id: 9, type: 'expense', amount: 600, category: 'Others', date: '2026-03-20', description: 'Stationery' },
  { id: 10, type: 'expense', amount: 5000, category: 'Bills', date: '2026-03-15', description: 'Internet and phone' },
];

var initialBudgets = [
  { category: 'Food', limit: 8000 },
  { category: 'Travel', limit: 3000 },
  { category: 'Bills', limit: 5000 },
  { category: 'Shopping', limit: 5000 },
  { category: 'Entertainment', limit: 2000 },
];

// FinanceApp - Root component managing all state and navigation
function FinanceApp() {
  var [authPage, setAuthPage] = useState('login'); // 'login' | 'register'
  var [isLoggedIn, setIsLoggedIn] = useState(false);
  var [currentPage, setCurrentPage] = useState('dashboard');
  var [transactions, setTransactions] = useState(initialTransactions);
  var [budgets, setBudgets] = useState(initialBudgets);
  var [user, setUser] = useState({
    fullName: 'Rahul Sharma',
    email: 'rahul@example.com',
    username: 'rahul_sharma',
    accountType: 'Personal',
  });

  // Auth handlers
  function handleLogin(email, password) {
    setUser(function (prev) { return { ...prev, email: email }; });
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  }

  function handleRegister(data) {
    setUser({
      fullName: data.fullName,
      email: data.email,
      username: data.username,
      accountType: 'Personal',
    });
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  }

  function handleLogout() {
    setIsLoggedIn(false);
    setAuthPage('login');
  }

  // Transaction handlers
  function handleAddExpense(expense) {
    setTransactions(function (prev) { return [...prev, expense]; });
  }

  function handleAddIncome(income) {
    setTransactions(function (prev) { return [...prev, income]; });
  }

  // Budget handler
  function handleSetBudget(category, limit) {
    setBudgets(function (prev) {
      var exists = prev.find(function (b) { return b.category === category; });
      if (exists) {
        return prev.map(function (b) {
          return b.category === category ? { ...b, limit: limit } : b;
        });
      }
      return [...prev, { category: category, limit: limit }];
    });
  }

  // Not logged in — show auth pages
  if (!isLoggedIn) {
    if (authPage === 'register') {
      return (
        <Register
          onRegister={handleRegister}
          onGoToLogin={function () { setAuthPage('login'); }}
        />
      );
    }
    return (
      <Login
        onLogin={handleLogin}
        onGoToRegister={function () { setAuthPage('register'); }}
      />
    );
  }

  // Render active page
  var pageContent = null;
  if (currentPage === 'dashboard') {
    pageContent = <Dashboard transactions={transactions} budgets={budgets} />;
  } else if (currentPage === 'add-expense') {
    pageContent = <AddExpense onAddExpense={handleAddExpense} />;
  } else if (currentPage === 'add-income') {
    pageContent = <AddIncome onAddIncome={handleAddIncome} />;
  } else if (currentPage === 'budget') {
    pageContent = <Budget budgets={budgets} transactions={transactions} onSetBudget={handleSetBudget} />;
  } else if (currentPage === 'reports') {
    pageContent = <Reports transactions={transactions} />;
  } else if (currentPage === 'profile') {
    pageContent = <Profile user={user} />;
  }

  return (
    <div className="app-layout">
      <Navbar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        userName={user.fullName}
        onLogout={handleLogout}
      />
      <div className="main-content">
        {pageContent}
      </div>
    </div>
  );
}

export default FinanceApp;
