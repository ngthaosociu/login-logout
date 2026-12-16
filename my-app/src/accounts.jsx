import { useState } from "react";
import accounts from "./account";
import "./account.css";

const nameCollator = new Intl.Collator("vi", { sensitivity: "accent" });

function compareNames(a, b) {
    const firstNameA = a.fullName.trim().split(/\s+/).pop();
    const firstNameB = b.fullName.trim().split(/\s+/).pop();
    return nameCollator.compare(firstNameA, firstNameB)
        || nameCollator.compare(a.fullName, b.fullName);
}

function Accounts() {
    const [searchName, setSearchName] = useState("");
    const [fromYear, setFromYear] = useState("");
    const [toYear, setToYear] = useState("");
    const [nameSort, setNameSort] = useState("none");
    const [searchRoles, setSearchRoles] = useState([]);

    const [searchResults, setSearchResults] = useState(null);
    const filteredAccounts = searchResults ?? accounts;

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

        const name = searchName.trim().replace(/\s+/g, " ").toLowerCase();

        const result = accounts.filter((account) => {
            const year = Number(account.birthDate.slice(0, 4));

            if (fromYear !== "" && year < Number(fromYear)) {
                return false;
            }

            if (toYear !== "" && year > Number(toYear)) {
                return false;
            }

            const matchName = account.fullName
                .toLowerCase()
                .includes(name);

            const matchRole =
                searchRoles.length === 0 ||
                searchRoles.includes(account.role);

            return matchName && matchRole;
        });

        setSearchResults(result);
        setCurrentPage(1);
    }

    function handleReset() {
        setSearchName("");
        setFromYear("");
        setToYear("");
        setNameSort("none");
        setSearchRoles([]);
        setSearchResults(null);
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

    const sortedAccounts = nameSort === "none"
        ? filteredAccounts
        : [...filteredAccounts].sort((a, b) => {
            const order = compareNames(a, b);
            return nameSort === "ascending" ? order : -order;
        });

    const currentAccounts = sortedAccounts.slice(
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
                    aria-label="Full name"
                    placeholder="Search by full name..."
                    value={searchName}
                    onChange={handleName}
                />

                <div className="birth-date-filter" role="group" aria-label="Date of birth">
                    <span>Birth year</span>
                    <input
                        type="number" min="1" max="9999"
                        aria-label="From year" placeholder="From year"
                        value={fromYear}
                        onChange={(e) => setFromYear(e.target.value)}
                    />
                    <span aria-hidden="true">–</span>
                    <input
                        type="number" min={fromYear || 1} max="9999"
                        aria-label="To year" placeholder="To year"
                        value={toYear}
                        onChange={(e) => setToYear(e.target.value)}
                    />
                </div>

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
                        <th aria-sort={nameSort}>
                            <button
                                type="button"
                                className="name-sort"
                                onClick={() => {
                                    setNameSort(nameSort === "ascending" ? "descending" : "ascending");
                                    setCurrentPage(1);
                                }}
                            >
                                Full Name <span aria-hidden="true">
                                    {{ none: "↕", ascending: "↑", descending: "↓" }[nameSort]}
                                </span>
                            </button>
                        </th>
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

            <div className="search-count" role="status">
                {searchResults !== null && (
                    <>Accounts found: <strong>{searchResults.length}</strong></>
                )}
            </div>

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
