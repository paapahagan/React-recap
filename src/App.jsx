import { FcMenu } from "react-icons/fc";
import { GoArrowLeft } from "react-icons/go";
import { useState } from "react";
import Task from "./components/Task";
import User from "./components/User";
import Condition from "./components/Condition";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("Overview");

  const tabs = [
    { id: 1, name: "Overview" },
    { id: 2, name: "Tasks" },
    { id: 3, name: "User" },
    { id: 4, name: "Condition" },
  ];

  return (
    <div className="container mx-auto min-h-screen flex">
      {/* navigation  */}
      <div
        className={`${isSidebarOpen ? "w-64" : "w-0"} bg-gray-200 transition-all duration-300 overflow-hidden shadow-2xl `}
      >
        <div className="p-4">
          <h2 className="text-2xl mb-5">React Mastery</h2>
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`p-2 cursor-pointer rounded border my-4 ${
                activeTab === tab.name
                  ? "bg-blue-500 text-white"
                  : "bg-white text-gray-800"
              }`}
              onClick={() => setActiveTab(tab.name)}
            >
              {tab.name}
            </div>
          ))}
        </div>
      </div>
      {/* main content  */}
      <div className="flex-1 gap-4  p-4">
        {/* menu icon */}
        <div>
          <button
            className="p-2 cursor-pointer rounded border"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            {isSidebarOpen ? <GoArrowLeft size={24} /> : <FcMenu size={24} />}
          </button>
        </div>
        <div>
          <div className="flex justify-center">
            {activeTab === "Overview" && (
              <div>
                <h1 className="text-2xl font-bold mb-4">Main Content</h1>
              </div>
            )}
          </div>

          {activeTab === "Tasks" && <Task />}
          {activeTab === "User" && <User />}
          {activeTab === "Condition" && <Condition />}
        </div>
      </div>
    </div>
  );
}

export default App;
