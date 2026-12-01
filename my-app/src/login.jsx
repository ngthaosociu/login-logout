import { useState } from "react";
import Home from "./home";
import "./login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(false);

  const accounts = [
    {
      id: 1,
      username: "admin",
      password: "admin123",
      fullName: "Administrator",
      role: "Admin"
    },
    {
      id: 2,
      username: "user",
      password: "user123",
      fullName: "User",
      role: "User"
    }
  ];

  function handleLogin(e) {
    e.preventDefault();

    const account = accounts.find(
      (a) => a.username === username.trim() &&
             a.password === password
    );

    if (account) {
      alert(
        "Username: " + account.username +
        "\nPassword: " + account.password
      );

      setUsername(account.username);
      setPassword("");
      setIsLogin(true);
    } else {
      alert("Invalid username or password!");
    }
  }

  function handleLogout() {
    setIsLogin(false);
    setUsername("");
    setPassword("");
  }

  if (isLogin) {
    return (
      <Home
        username={username}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <div className="container">
      <div className="sidebar">
        <div className="logo">
          <h3>BALLISTICS<span>IQ</span></h3>
        </div>

        <div className="welcome">
          <p>GUIDE LIBRARY</p>
          <h1>Welcome</h1>
        </div>

        <div className="footer">
          © 2026 BALLISTICSIQ
        </div>
      </div>

      <div className="main">
        <div className="header">
          <span>Home</span>
          <span>/</span>
          <b>Login</b>
        </div>

        <div className="content">
          <div className="login-card">
            <h1>Sign in</h1>

            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label>Username</label>

                <input
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Password</label>

                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="login-button"
              >
                Sign in
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;