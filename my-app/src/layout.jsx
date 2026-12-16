import { useState } from "react";
import Home from "./home";
import Accounts from "./accounts";
import UserGuides from "./userguide";
import "./layout.css";

function Layout({ username, onLogout }) {
  const [page, setPage] = useState("Home");

  return (
    <div className="layout-container">
      <div className="home-sidebar">
        <div className="home-logo">
          <h3>BALLISTICS<span>IQ</span></h3>
        </div>

        <div className="home-menu">
          <button
            className={page === "Home" ? "active" : ""}
            onClick={() => setPage("Home")}
          >
            Home
          </button>

          <button
            className={page === "Accounts" ? "active" : ""}
            onClick={() => setPage("Accounts")}
          >
            Accounts
          </button>

          <button
            className={page === "User Guides" ? "active" : ""}
            onClick={() => setPage("User Guides")}
          >
            User Guides
          </button>
        </div>

        <div className="home-footer">
          © 2026 BALLISTICSIQ
        </div>
      </div>

      <div className="home-main">
        <div className="home-header">
          <b>{page}</b>

          <div className="home-account">
            <span>{username}</span>

            <button onClick={onLogout}>
              Logout
            </button>
          </div>
        </div>

        <div className="home-content">
          {page === "Home" && <Home username={username} />}

          {page === "Accounts" && <Accounts />}

          {page === "User Guides" && <UserGuides />}
        </div>
      </div>
    </div>
  );
}

export default Layout;
