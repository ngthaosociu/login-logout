import "./home.css";

function Home({ username, onLogout }) {
  return (
    <div className="home-container">
      <div className="home-sidebar">
        <h3>BALLISTICS<span>IQ</span></h3>

        <div className="home-menu">
          <p>Home</p>
        </div>

        <div className="home-footer">
          © 2026 BALLISTICSIQ
        </div>
      </div>

      <div className="home-main">
        <div className="home-header">
          <b>Home</b>

          <div className="home-account">
            <span>{username}</span>
            <button onClick={onLogout}>Logout</button>
          </div>
        </div>

        <div className="home-content">
          <h1>Welcome, {username}!</h1>
        </div>
      </div>
    </div>
  );
}

export default Home;