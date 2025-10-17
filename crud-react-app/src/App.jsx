
import { useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";

function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  // CREATE
  const addUser = (user) => {
    setUsers([...users, { id: Date.now(), ...user }]);
  };

  // UPDATE
  const updateUser = (updatedUser) => {
    setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
    setEditingUser(null);
  };

  // DELETE
  const deleteUser = (id) => {
    setUsers(users.filter(u => u.id !== id));
  };

  // EDIT (Select user to edit)
  const editUser = (user) => {
    setEditingUser(user);
  };

  return (
    <div className="container">
      <h1>ADEBAYO'S CRUD PROJECT </h1>
      <h4>FRONTEND</h4>
      <UserForm
        addUser={addUser}
        updateUser={updateUser}
        editingUser={editingUser}
      />
      <UserList
        users={users}
        editUser={editUser}
        deleteUser={deleteUser}
      />
    </div>
  );
}

export default App;
