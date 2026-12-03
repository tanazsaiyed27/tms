
import { useState } from "react";
import { toast } from "react-toastify";

export default function ManageUsers() {
  const [users, setUsers] = useState([
    { id: 1, name: "John Smith", email: "john@gmail.com" },
    { id: 2, name: "Sarah Wilson", email: "sarah@gmail.com" },
    { id: 3, name: "David Brown", email: "david@gmail.com" }
  ]);

  function remove(id) {
    setUsers(users.filter(user => user.id !== id));
    toast.success("User removed from demo list");
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-7">Manage Users</h1>
      <div className="bg-white rounded-xl p-5 overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} className="border-b">
                <td className="p-3">{user.name}</td>
                <td className="p-3">{user.email}</td>
                <td className="p-3">
                  <button onClick={() => remove(user.id)}
                    className="bg-red-100 text-red-600 px-4 py-2 rounded-lg">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
