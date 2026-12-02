import accounts from "./account.js";
import "./account.css";

function Accounts() {
  return (
    <div className="accounts-container">
      <h1>Accounts</h1>

      <table className="accounts-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Full Name</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          {accounts.map((account) => (
            <tr key={account.id}>
              <td>{account.id}</td>
              <td>{account.username}</td>
              <td>{account.fullName}</td>
              <td>
                <span
                  className={
                    account.role === "Admin"
                      ? "role-admin"
                      : "role-user"
                  }
                >
                  {account.role}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Accounts;