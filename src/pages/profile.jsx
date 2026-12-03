
import { useState } from "react";
import useAuth from "../hooks/useAuth";
import { toast } from "react-toastify";

export default function Profile() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState("");

  function save(e) {
    e.preventDefault();
    const updated = { ...user, name, phone };
    localStorage.setItem("travelUser", JSON.stringify(updated));
    toast.success("Profile saved locally");
  }

  return (
    <div className="max-w-2xl bg-white p-8 rounded-xl shadow-sm">
      <h1 className="text-3xl font-bold mb-7">My Profile</h1>
      <form onSubmit={save}>
        <label className="block mb-2">Full Name</label>
        <input className="border p-3 w-full rounded-lg mb-5"
          value={name} onChange={e => setName(e.target.value)} />
        <label className="block mb-2">Email</label>
        <input className="border p-3 w-full rounded-lg mb-5"
          value={user?.email || ""} disabled />
        <label className="block mb-2">Phone Number</label>
        <input className="border p-3 w-full rounded-lg mb-6"
          value={phone} onChange={e => setPhone(e.target.value)} />
        <button className="bg-blue-600 text-white px-7 py-3 rounded-lg">
          Save Profile
        </button>
      </form>
    </div>
  );
}
