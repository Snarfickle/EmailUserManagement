import React, { useState, useEffect } from "react";
import { updateUser } from "../api/users";

export default function UserForm({ onUserCreated, onUserUpdated, userToEdit }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});

  // Populate form when editing
  useEffect(() => {
    if (userToEdit) {
      setName(userToEdit.name);
      setEmail(userToEdit.email);
      setEditingId(userToEdit.id);
    }
  }, [userToEdit]);

  async function handleSubmit(e) {
    e.preventDefault();

    // Basic frontend validation
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!email.trim()) newErrors.email = "Email is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      if (editingId) {
        // EDIT MODE
        const updated = await updateUser(editingId, { name, email });
        onUserUpdated(updated);

      } else {
        // CREATE MODE
        const res = await fetch("http://localhost:8080/api/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email }),
        });

        const data = await res.json();

        if (!res.ok) {
          setErrors(data);
          return;
        }

        onUserCreated(data);
      }

      // Reset form
      setName("");
      setEmail("");
      setEditingId(null);
      setErrors({});

    } catch (err) {
      console.error(err);
      setErrors({ error: "An error occurred." });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="user-form">
      <h2>{editingId ? "Edit User" : "Add User"}</h2>

      <label>Name</label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {errors.name && <p className="error-text">{errors.name}</p>}

      <label>Email</label>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {errors.email && <p className="error-text">{errors.email}</p>}

      {errors.error && <p className="error-text">{errors.error}</p>}

      <button type="submit">
        {editingId ? "Save Changes" : "Create User"}
      </button>
    </form>
  );
}
