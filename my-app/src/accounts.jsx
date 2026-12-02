import accounts from "./account";

function Accounts() {
  return (
    <div>
      <h1>Accounts</h1>

      <table>
        <thead>
            <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Full Name</th>
            <th>Role</th>
            </tr>
        </thead>
      </table>

      <tbody>
        {accounts.map((account) => (
            <tr key={account.id}>
                <td>{account.id}</td>
                <td>{account.username}</td>
                <td>{account.fullName}</td>
                <td>{account.role}</td>
            </tr>
        ))}
      </tbody>
    </div>
  );
}

export default Accounts;