import React from "react";
import "./ComponentCSS/UserTable.css";

export default function UserTable({ users, onDelete, onEdit }) {
  return (
    <div className="user-table-container">
      <h2>User List</h2>

      {users.length === 0 ? (
        <p className="empty-message">No users found.</p>
      ) : (
        <table className="user-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                    <button
                    className="edit-btn"
                    onClick={() => onEdit(user)}
                    >
                    Edit
                    </button>
                    <button
                    className="delete-btn"
                    onClick={() => onDelete(user.id)}
                    >
                    Delete
                    </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
