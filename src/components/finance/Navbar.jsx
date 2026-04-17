// Navbar - Sidebar navigation for the finance app
function Navbar(props) {
  // props: currentPage, onNavigate, userName, onLogout
  var pages = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'add-expense', label: 'Add Expense', icon: '💸' },
    { id: 'add-income', label: 'Add Income', icon: '💰' },
    { id: 'budget', label: 'Budget', icon: '🎯' },
    { id: 'reports', label: 'Reports', icon: '📈' },
    { id: 'profile', label: 'Profile', icon: '👤' },
  ];

  return (
    <nav className="sidebar">
      <div className="sidebar-brand">
        <h2>💳 FinTrack</h2>
        <small>Personal Finance</small>
      </div>
      {pages.map(function (page) {
        return (
          <button
            key={page.id}
            className={`nav-item ${props.currentPage === page.id ? 'active' : ''}`}
            onClick={function () { props.onNavigate(page.id); }}
          >
            <span className="nav-icon">{page.icon}</span>
            {page.label}
          </button>
        );
      })}
      <button className="nav-item logout" onClick={props.onLogout}>
        <span className="nav-icon">🚪</span>
        Logout
      </button>
    </nav>
  );
}

export default Navbar;
