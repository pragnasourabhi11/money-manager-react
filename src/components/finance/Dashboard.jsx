import SummaryCard from './SummaryCard';
import TransactionList from './TransactionList';

// Dashboard - Main overview page
function Dashboard(props) {
  // props: transactions, budgets
  var transactions = props.transactions || [];
  var budgets = props.budgets || [];

  // Calculate totals
  var totalIncome = 0;
  var totalExpense = 0;
  var categorySpending = {};

  transactions.forEach(function (txn) {
    if (txn.type === 'income') {
      totalIncome += txn.amount;
    } else {
      totalExpense += txn.amount;
      var cat = txn.category || 'Others';
      categorySpending[cat] = (categorySpending[cat] || 0) + txn.amount;
    }
  });

  var balance = totalIncome - totalExpense;

  // Total budget
  var totalBudget = budgets.reduce(function (sum, b) { return sum + b.limit; }, 0);

  // Recent transactions (last 5)
  var recent = transactions.slice(-5).reverse();

  // Max category spending for bar width
  var maxCat = Math.max.apply(null, Object.values(categorySpending).concat([1]));

  var barColors = {
    Food: 'bar-food',
    Travel: 'bar-travel',
    Bills: 'bar-bills',
    Shopping: 'bar-shopping',
    Entertainment: 'bar-entertainment',
    Others: 'bar-others',
  };

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Your financial overview at a glance</p>
      </div>

      <div className="summary-grid">
        <SummaryCard label="Total Income" amount={totalIncome} type="income" />
        <SummaryCard label="Total Expenses" amount={totalExpense} type="expense" />
        <SummaryCard label="Balance" amount={balance} type="balance" />
        <SummaryCard label="Monthly Budget" amount={totalBudget} type="budget" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <div className="card">
          <h3>Recent Transactions</h3>
          <TransactionList transactions={recent} />
        </div>

        <div className="card">
          <h3>Category-wise Spending</h3>
          {Object.keys(categorySpending).length === 0 && (
            <p style={{ color: '#a0aec0', fontSize: '14px' }}>No spending data yet.</p>
          )}
          {Object.keys(categorySpending).map(function (cat) {
            var pct = (categorySpending[cat] / maxCat) * 100;
            return (
              <div className="category-bar-container" key={cat}>
                <div className="category-bar-header">
                  <span className="cat-name">{cat}</span>
                  <span className="cat-amount">₹{Number(categorySpending[cat]).toLocaleString('en-IN')}</span>
                </div>
                <div className="category-bar-bg">
                  <div
                    className={`category-bar-fill ${barColors[cat] || 'bar-others'}`}
                    style={{ width: pct + '%' }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
