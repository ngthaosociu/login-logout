import { useState } from "react";
import accounts from "./account";
import "./account.css";

function Accounts() {
    const [searchName, setSearchName] = useState("");
    const [searchRole, setSearchRole] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);

    const accountsPerPage = 10;

    const filteredAccounts = accounts.filter((account) => {
        const matchName = account.fullName
            .toLowerCase()
            .includes(searchName.toLowerCase().trim());

        const matchRole =
            searchRole === "All" || account.role === searchRole;

        return matchName && matchRole;
    });

    const totalPages = Math.ceil(
        filteredAccounts.length / accountsPerPage
    );

    const firstIndex = (currentPage - 1) * accountsPerPage;
    const lastIndex = firstIndex + accountsPerPage;

    const currentAccounts = filteredAccounts.slice(
        firstIndex,
        lastIndex
    );

    function handleName(e) {
        setSearchName(e.target.value);
        setCurrentPage(1);
    }

    function handleRole(e) {
        setSearchRole(e.target.value);
        setCurrentPage(1);
    }

    function handleReset() {
        setSearchName("");
        setSearchRole("All");
        setCurrentPage(1);
    }

    return (
        <div className="accounts-container">
            <h2>Accounts</h2>

            <div className="filter-container">
                <input
                    type="text"
                    placeholder="Search by name..."
                    value={searchName}
                    onChange={handleName}
                />

                <select
                    value={searchRole}
                    onChange={handleRole}
                >
                    <option value="All">All roles</option>
                    <option value="Admin">Admin</option>
                    <option value="Manager">Manager</option>
                    <option value="User">User</option>
                </select>

                <button onClick={handleReset}>
                    Reset
                </button>
            </div>

            <p>Total accounts: {filteredAccounts.length}</p>

            <table className="accounts-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Username</th>
                        <th>Full Name</th>
                        <th>Password</th>
                        <th>Role</th>
                    </tr>
                </thead>

                <tbody>
                    {currentAccounts.map((account) => (
                        <tr key={account.id}>
                            <td>{account.id}</td>
                            <td>{account.username}</td>
                            <td>{account.fullName}</td>
                            <td>{account.password}</td>
                            <td>{account.role}</td>
                        </tr>
                    ))}

                    {currentAccounts.length === 0 && (
                        <tr>
                            <td colSpan="5">
                                No accounts found
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

            {totalPages > 0 && (
                <div className="pagination">
                    <button
                        disabled={currentPage === 1}
                        onClick={() =>
                            setCurrentPage(currentPage - 1)
                        }
                    >
                        Previous
                    </button>

                    <span>
                        {currentPage} / {totalPages}
                    </span>

                    <button
                        disabled={currentPage === totalPages}
                        onClick={() =>
                            setCurrentPage(currentPage + 1)
                        }
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}

export default Accounts;