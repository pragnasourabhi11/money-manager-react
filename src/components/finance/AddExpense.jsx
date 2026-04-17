import { useState } from 'react';

// AddExpense - Form to add a new expense
function AddExpense(props) {
  // props: onAddExpense
  var [amount, setAmount] = useState('');
  var [category, setCategory] = useState('Food');
  var [date, setDate] = useState('');
  var [description, setDescription] = useState('');
  var [success, setSuccess] = useState(false);

  var categories = ['Food', 'Travel', 'Bills', 'Shopping', 'Entertainment', 'Others'];

  function handleSubmit(e) {
    e.preventDefault();
    if (!amount || !date) return;

    props.onAddExpense({
      id: Date.now(),
      type: 'expense',
      amount: Number(amount),
      category: category,
      date: date,
      description: description || 'No description',
    });

    setAmount('');
    setCategory('Food');
    setDate('');
    setDescription('');
    setSuccess(true);
    setTimeout(function () { setSuccess(false); }, 2000);
  }

  return (
    <div>
      <div className="page-header">
        <h1>Add Expense</h1>
        <p>Record a new expense transaction</p>
      </div>

      <div className="card form-card">
        {success && <div className="success-msg">✅ Expense added successfully!</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Amount (₹)</label>
            <input type="number" placeholder="Enter amount" value={amount} onChange={function (e) { setAmount(e.target.value); }} min="1" />
          </div>
          <div className="form-group">
            <label>Category</label>
            <select value={category} onChange={function (e) { setCategory(e.target.value); }}>
              {categories.map(function (cat) {
                return <option key={cat} value={cat}>{cat}</option>;
              })}
            </select>
          </div>
          <div className="form-group">
            <label>Date</label>
            <input type="date" value={date} onChange={function (e) { setDate(e.target.value); }} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <input type="text" placeholder="What was this expense for?" value={description} onChange={function (e) { setDescription(e.target.value); }} />
          </div>
          <button type="submit" className="btn-primary">Add Expense</button>
        </form>
      </div>
    </div>
  );
}

export default AddExpense;
