// Profile - Display user information
function Profile(props) {
  // props: user ({ fullName, email, userId, accountType })
  var user = props.user || {};
  var initials = (user.fullName || 'U').charAt(0).toUpperCase();

  return (
    <div>
      <div className="page-header">
        <h1>Profile</h1>
        <p>Your account information</p>
      </div>

      <div className="card profile-card">
        <div className="profile-avatar">{initials}</div>
        <div className="profile-row">
          <span className="label">Full Name</span>
          <span className="value">{user.fullName || '—'}</span>
        </div>
        <div className="profile-row">
          <span className="label">Email</span>
          <span className="value">{user.email || '—'}</span>
        </div>
        <div className="profile-row">
          <span className="label">Username</span>
          <span className="value">{user.username || '—'}</span>
        </div>
        <div className="profile-row">
          <span className="label">Account Type</span>
          <span className="value">{user.accountType || 'Personal'}</span>
        </div>
      </div>
    </div>
  );
}

export default Profile;
