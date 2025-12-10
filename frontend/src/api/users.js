export async function deleteUser(id) {
  const res = await fetch(`http://localhost:8080/api/users/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to delete user");
  }

  return true;
}

export async function updateUser(id, user) {
  const res = await fetch(`http://localhost:8080/api/users/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });

  const data = await res.json();

  if (!res.ok) {
    throw data;
  }

  return data;
}

