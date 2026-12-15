import { useState } from "react";
import accounts from "./account";
import "./account.css";

function Accounts() {
    const [searchName, setSearchName] = useState("");
    const [searchRoles, setSearchRoles] = useState([]);

    const [filteredAccounts, setFilteredAccounts] =
        useState(accounts);

    const [currentPage, setCurrentPage] = useState(1);

    const accountsPerPage = 10;

    function handleName(e) {
        setSearchName(e.target.value);
    }

    function handleRole(e) {
        const role = e.target.value;

        if (e.target.checked) {
            setSearchRoles([...searchRoles, role]);
        } else {
            setSearchRoles(
                searchRoles.filter((item) => item !== role)
            );
        }
    }

    function handleSearch(e) {
        e.preventDefault();

        const result = accounts.filter((account) => {
            const matchName = account.fullName
                .toLowerCase()
                .includes(searchName.toLowerCase().trim());

            const matchRole =
                searchRoles.length === 0 ||
                searchRoles.includes(account.role);

            return matchName && matchRole;
        });

        setFilteredAccounts(result);
        setCurrentPage(1);
    }

    function handleReset() {
        setSearchName("");
        setSearchRoles([]);
        setFilteredAccounts(accounts);
        setCurrentPage(1);
    }

    function formatDate(date) {
        return date.split("-").reverse().join("/");
    }

    const totalPages = Math.ceil(
        filteredAccounts.length / accountsPerPage
    );

    const firstIndex =
        (currentPage - 1) * accountsPerPage;

    const lastIndex = firstIndex + accountsPerPage;

    const currentAccounts = filteredAccounts.slice(
        firstIndex,
        lastIndex
    );

    return (
        <div className="accounts-container">
            <h2>Accounts</h2>

            <form
                className="filter-container"
                onSubmit={handleSearch}
            >
                <input
                    type="text"
                    placeholder="Search by name..."
                    value={searchName}
                    onChange={handleName}
                />

                <div className="role-filter">
                    <label>
                        <input
                            type="checkbox"
                            value="Admin"
                            checked={searchRoles.includes("Admin")}
                            onChange={handleRole}
                        />
                        Admin
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            value="Manager"
                            checked={searchRoles.includes("Manager")}
                            onChange={handleRole}
                        />
                        Manager
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            value="User"
                            checked={searchRoles.includes("User")}
                            onChange={handleRole}
                        />
                        User
                    </label>
                </div>

                <button type="submit">
                    Search
                </button>

                <button
                    type="button"
                    onClick={handleReset}
                >
                    Reset
                </button>
            </form>

            <table className="accounts-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Username</th>
                        <th>Full Name</th>
                        <th>Date of Birth</th>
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
                            <td>
                                {formatDate(account.birthDate)}
                            </td>
                            <td>{account.password}</td>
                            <td>{account.role}</td>
                        </tr>
                    ))}

                    {currentAccounts.length === 0 && (
                        <tr>
                            <td colSpan="6">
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

                    {Array.from(
                        { length: totalPages },
                        (_, index) => (
                            <button
                                key={index}
                                className={
                                    currentPage === index + 1
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setCurrentPage(index + 1)
                                }
                            >
                                {index + 1}
                            </button>
                        )
                    )}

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