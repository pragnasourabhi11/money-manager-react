import { useState } from 'react';

// AddIncome - Form to add a new income
function AddIncome(props) {
  // props: onAddIncome
  var [amount, setAmount] = useState('');
  var [source, setSource] = useState('');
  var [date, setDate] = useState('');
  var [description, setDescription] = useState('');
  var [success, setSuccess] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!amount || !source || !date) return;

    props.onAddIncome({
      id: Date.now(),
      type: 'income',
      amount: Number(amount),
      source: source,
      category: source,
      date: date,
      description: description || 'No description',
    });

    setAmount('');
    setSource('');
    setDate('');
    setDescription('');
    setSuccess(true);
    setTimeout(function () { setSuccess(false); }, 2000);
  }

  return (
    <div>
      <div className="page-header">
        <h1>Add Income</h1>
        <p>Record a new income transaction</p>
      </div>

      <div className="card form-card">
        {success && <div className="success-msg">✅ Income added successfully!</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Amount (₹)</label>
            <input type="number" placeholder="Enter amount" value={amount} onChange={function (e) { setAmount(e.target.value); }} min="1" />
          </div>
          <div className="form-group">
            <label>Source</label>
            <input type="text" placeholder="e.g. Salary, Freelance, Gift" value={source} onChange={function (e) { setSource(e.target.value); }} />
          </div>
          <div className="form-group">
            <label>Date</label>
            <input type="date" value={date} onChange={function (e) { setDate(e.target.value); }} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <input type="text" placeholder="Additional details" value={description} onChange={function (e) { setDescription(e.target.value); }} />
          </div>
          <button type="submit" className="btn-primary">Add Income</button>
        </form>
      </div>
    </div>
  );
}

export default AddIncome;
