import { useState, useEffect } from "react";

function UserForm({ addUser, updateUser, editingUser }) {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    address: "",
  });

  useEffect(() => {
    if (editingUser) {
      setUser(editingUser);
    }
  }, [editingUser]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user.name || !user.email || !user.phone) {
      alert("Please fill all required fields");
      return;
    }

    if (editingUser) {
      updateUser(user);
    } else {
      addUser(user);
    }

    // Reset form
    setUser({
      name: "",
      email: "",
      phone: "",
      age: "",
      gender: "",
      address: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="user-form">
      <input
        type="text"
        placeholder="Full Name"
        value={user.name}
        onChange={(e) => setUser({ ...user, name: e.target.value })}
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
        required
      />
      <input
        type="tel"
        placeholder="Phone Number"
        value={user.phone}
        onChange={(e) => setUser({ ...user, phone: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="Age"
        value={user.age}
        onChange={(e) => setUser({ ...user, age: e.target.value })}
      />
      <select
        value={user.gender}
        onChange={(e) => setUser({ ...user, gender: e.target.value })}
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>
      <textarea
        placeholder="Address"
        value={user.address}
        onChange={(e) => setUser({ ...user, address: e.target.value })}
      ></textarea>

      <button type="submit">
        {editingUser ? "Update User" : "Add User"}
      </button>
    </form>
  );
}

export default UserForm;
