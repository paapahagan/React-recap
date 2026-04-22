import React, { useState } from "react";

function Condition() {
  const users = [
    { id: 1, name: "John Doe", isActive: true, isPremium: true },
    { id: 2, name: "Jane Smith", isActive: false, isPremium: false },
    { id: 3, name: "Bob Johnson", isActive: true, isPremium: false },
  ];
  const [isActive, setIsActive] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  return (
    <div>
      <div className="container w-full mx-auto p-4">
        <div className="flex justify-center">
          <h1>Active Users</h1>
        </div>
        {/* <div className="grid gap-4">
          {users.map((user) => (
            <div
              key={user.id}
              className="border border-gray-300 p-4 rounded shadow"
            >
              <h2 className="text-lg font-bold">{user.name}</h2>
              <p>Status: {user.isActive ? "Active" : "Inactive"}</p>
              <p>Premium: {user.isPremium ? "Yes" : "No"}</p>
            </div>
          ))}
        </div> */}
        {/* if user active change bg color and if premium add star icon else regular user */}
        <div className="grid gap-4">
          {users.map((user) => (
            <div
              key={user.id}
              className={`border border-gray-300 p-4 rounded shadow ${
                user.isActive ? "bg-green-100" : "bg-red-100"
              }`}
            >
              <p>
                {user.isActive ? (
                  <span>
                    {isPremium ? "⭐" : "👤"} User: {user.name}
                  </span>
                ) : (
                  <span>Inactive User</span>
                )}
              </p>
              <p>Status: {isActive ? "🟢 Active" : "⚫ Inactive"}</p>
              {/* <h2 className="text-lg font-bold">
                {user.name} {user.isPremium && "⭐"}
              </h2>
              <p>Status: {user.isActive ? "Active" : "Inactive"}</p>
              <p>Premium: {user.isPremium ? "Yes" : "No"}</p> */}
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-center mt-4">
        <h1>Toggle User Status</h1>
      </div>
      <div className="flex justify-between p-4">
        <button
          onClick={() => setIsActive(!isActive)}
          className=" px-4 py-1 bg-blue-400 hover:bg-blue-600 rounded-md cursor-pointer"
        >
          Active
        </button>
        <button
          onClick={() => setIsPremium(!isPremium)}
          className=" px-4 py-1 bg-green-400 hover:bg-green-600 rounded-md cursor-pointer"
        >
          Premium
        </button>
      </div>
    </div>
  );
}

export default Condition;
