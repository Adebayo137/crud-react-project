function UserList({ users, editUser, deleteUser }) {
  if (users.length === 0) {
    return <p>No users added yet.</p>;
  }

  return (
    <div className="user-list">
      {users.map((u) => (
        <div key={u.id} className="user-card">
          <p><strong>Name:</strong> {u.name}</p>
          <p><strong>Email:</strong> {u.email}</p>
          <p><strong>Phone:</strong> {u.phone}</p>
          <p><strong>Age:</strong> {u.age}</p>
          <p><strong>Gender:</strong> {u.gender}</p>
          <p><strong>Address:</strong> {u.address}</p>

          <div className="buttons">
            <button onClick={() => editUser(u)}>Edit</button>
            <button onClick={() => deleteUser(u.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default UserList;
