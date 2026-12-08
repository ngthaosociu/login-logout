import { useState } from "react";
import accounts from "./account";
import "./account.css";

function Accounts() {
    const [currentPage, setCurrentPage] = useState(1);

    const accountsPerPage = 10;

    const totalPages = Math.ceil(accounts.length / accountsPerPage);

    const startIndex = (currentPage - 1) * accountsPerPage;

    const endIndex = startIndex + accountsPerPage;

    const currentAccounts = accounts.slice(startIndex, endIndex);

    return (
        <div className="accounts-container">
            <h2>Accounts</h2>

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
                </tbody>
            </table>

            <div className="pagination">
                <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                >
                    Previous
                </button>

                {Array.from({ length: totalPages }, (_, index) => (
                    <button
                        key={index}
                        className={
                            currentPage === index + 1 ? "active" : ""
                        }
                        onClick={() => setCurrentPage(index + 1)}
                    >
                        {index + 1}
                    </button>
                ))}

                <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(currentPage + 1)}
                >
                    Next
                </button>
            </div>
        </div>
    );
}

export default Accounts;