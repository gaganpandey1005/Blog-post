import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navigation = () => {
  const { user, logout } = useContext(AuthContext);
  return (
    <nav className="bg-white shadow p-4 flex justify-between">
      <h1 className="text-xl font-bold">Blog Platform</h1>
      {user && (
        <button onClick={logout} className="text-gray-600">
          Logout
        </button>
      )}
    </nav>
  );
};

export default Navigation;
