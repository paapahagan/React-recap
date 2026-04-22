import React, { useState } from "react";

function User() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("usa");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    // console.log("Name:", name);
    // console.log("Email:", email);
    // console.log("Country:", country);
    alert(`Name: ${name}, Email: ${email}, Country: ${country}`);
  };

  return (
    <div classname="container w-full mx-auto p-4">
      <div className="flex justify-center">
        <h1>User Form</h1>
      </div>
      <form className=" grid gap-4">
        <div className="flex justify-items-center gap-4">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            className="py-2 px-4 border border-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="flex justify-items-center gap-4">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            className="py-2 px-4 border border-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="flex justify-items-center gap-4">
          <label>Country:</label>
          <select
            name="country"
            className="py-2 px-4 border border-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          >
            <option value="usa">USA</option>
            <option value="canada">Canada</option>
            <option value="uk">UK</option>
          </select>
        </div>
        <button
          type="submit"
          onClick={handleSubmit}
          className="py-2 px-4 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default User;
