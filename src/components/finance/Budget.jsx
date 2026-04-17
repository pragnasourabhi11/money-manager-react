import { useState } from 'react';
import BudgetCard from './BudgetCard';

// Budget - Set and view category-wise budgets
function Budget(props) {
  // props: budgets, transactions, onSetBudget
  var [category, setCategory] = useState('Food');
  var [limit, setLimit] = useState('');

  var categories = ['Food', 'Travel', 'Bills', 'Shopping', 'Entertainment', 'Others'];
  var transactions = props.transactions || [];
  var budgets = props.budgets || [];

  // Calculate spending per category
  var spending = {};
  transactions.forEach(function (txn) {
    if (txn.type === 'expense') {
      var cat = txn.category || 'Others';
      spending[cat] = (spending[cat] || 0) + txn.amount;
    }
  });

  function handleSet(e) {
    e.preventDefault();
    if (!limit || Number(limit) <= 0) return;
    props.onSetBudget(category, Number(limit));
    setLimit('');
  }

  return (
    <div>
      <div className="page-header">
        <h1>Budget</h1>
        <p>Set and track your category-wise budgets</p>
      </div>

      <div className="card">
        <h3>Set Budget</h3>
        <form onSubmit={handleSet}>
          <div className="budget-form-row">
            <div className="form-group">
              <label>Category</label>
              <select value={category} onChange={function (e) { setCategory(e.target.value); }}>
                {categories.map(function (cat) {
                  return <option key={cat} value={cat}>{cat}</option>;
                })}
              </select>
            </div>
            <div className="form-group">
              <label>Budget Limit (₹)</label>
              <input type="number" placeholder="e.g. 5000" value={limit} onChange={function (e) { setLimit(e.target.value); }} min="1" />
            </div>
            <button type="submit" className="btn-sm">Set</button>
          </div>
        </form>
      </div>

      <div className="budget-grid">
        {budgets.map(function (b) {
          return (
            <BudgetCard
              key={b.category}
              category={b.category}
              limit={b.limit}
              spent={spending[b.category] || 0}
            />
          );
        })}
        {budgets.length === 0 && (
          <div className="card">
            <p style={{ color: '#a0aec0', fontSize: '14px' }}>No budgets set yet. Use the form above to set category budgets.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Budget;
