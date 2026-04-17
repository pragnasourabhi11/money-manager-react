import ReportTable from './ReportTable';

// Reports - Monthly spending summary and category-wise reports
function Reports(props) {
  // props: transactions
  var transactions = props.transactions || [];

  // Category-wise spending
  var categorySpending = {};
  var totalExpense = 0;
  transactions.forEach(function (txn) {
    if (txn.type === 'expense') {
      var cat = txn.category || 'Others';
      categorySpending[cat] = (categorySpending[cat] || 0) + txn.amount;
      totalExpense += txn.amount;
    }
  });

  // Monthly spending
  var monthlySpending = {};
  transactions.forEach(function (txn) {
    if (txn.type === 'expense' && txn.date) {
      var month = txn.date.substring(0, 7); // YYYY-MM
      monthlySpending[month] = (monthlySpending[month] || 0) + txn.amount;
    }
  });

  var months = Object.keys(monthlySpending).sort();
  var maxMonthly = Math.max.apply(null, Object.values(monthlySpending).concat([1]));

  // Category report table
  var catColumns = ['Category', 'Amount (₹)', '% of Total'];
  var catRows = Object.keys(categorySpending).map(function (cat) {
    var amt = categorySpending[cat];
    var pct = totalExpense > 0 ? ((amt / totalExpense) * 100).toFixed(1) + '%' : '0%';
    return [cat, '₹' + Number(amt).toLocaleString('en-IN'), pct];
  });

  // Bar colors
  var barColorList = ['#f56565', '#ed8936', '#ecc94b', '#48bb78', '#667eea', '#a0aec0'];
  var catKeys = Object.keys(categorySpending);
  var maxCat = Math.max.apply(null, Object.values(categorySpending).concat([1]));

  return (
    <div>
      <div className="page-header">
        <h1>Reports</h1>
        <p>Analyze your spending patterns</p>
      </div>

      {/* Monthly Spending Bar Chart */}
      <div className="card">
        <h3>Monthly Spending</h3>
        {months.length === 0 ? (
          <p style={{ color: '#a0aec0', fontSize: '14px' }}>No expense data to display.</p>
        ) : (
          <div className="bar-chart">
            {months.map(function (m, i) {
              var height = (monthlySpending[m] / maxMonthly) * 160;
              return (
                <div className="bar-col" key={m}>
                  <div className="bar-value">₹{Number(monthlySpending[m]).toLocaleString('en-IN')}</div>
                  <div
                    className="bar-fill"
                    style={{
                      height: height + 'px',
                      background: barColorList[i % barColorList.length],
                    }}
                  ></div>
                  <div className="bar-label">{m}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Category-wise Bar Chart */}
      <div className="card">
        <h3>Category-wise Spending</h3>
        {catKeys.length === 0 ? (
          <p style={{ color: '#a0aec0', fontSize: '14px' }}>No spending data yet.</p>
        ) : (
          <>
            {catKeys.map(function (cat, i) {
              var pct = (categorySpending[cat] / maxCat) * 100;
              return (
                <div className="category-bar-container" key={cat}>
                  <div className="category-bar-header">
                    <span className="cat-name">{cat}</span>
                    <span className="cat-amount">₹{Number(categorySpending[cat]).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="category-bar-bg">
                    <div
                      className="category-bar-fill"
                      style={{ width: pct + '%', background: barColorList[i % barColorList.length] }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </>
        )}
      </div>

      {/* Category Table */}
      <div className="card">
        <h3>Expense Breakdown</h3>
        {catRows.length === 0 ? (
          <p style={{ color: '#a0aec0', fontSize: '14px' }}>No data available.</p>
        ) : (
          <ReportTable columns={catColumns} rows={catRows} />
        )}
      </div>
    </div>
  );
}

export default Reports;
