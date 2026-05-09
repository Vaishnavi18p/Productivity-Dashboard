import { useState, useEffect } from "react";
import TaskInput from "./components/TaskInput";
import Timer from "./components/Timer";
import ProgressChart from "./components/ProgressChart";
import bgImage from "./assets/anime-bg.png";

function App() {

  const [filter, setFilter] = useState("All");

  const [darkMode, setDarkMode] = useState(false);

  // Load tasks from localStorage
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks
      ? JSON.parse(savedTasks)
      : [];
  });

  // Add Task
  const addTask = (newTask, category, priority) => {

    setTasks([
      ...tasks,
      {
        text: newTask,
        completed: false,
        category,
        priority
      }
    ]);
  };

  // Save tasks
  useEffect(() => {
    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  // Delete task
  const deleteTask = (index) => {

    const updatedTasks = tasks.filter(
      (_, i) => i !== index
    );

    setTasks(updatedTasks);
  };

  // Toggle complete
  const toggleComplete = (index) => {

    const updatedTasks = tasks.map((task, i) =>

      i === index
        ? {
            ...task,
            completed: !task.completed
          }
        : task
    );

    setTasks(updatedTasks);
  };

  // Progress calculations
  const totalTasks = tasks.length;

  const completedTasks =
    tasks.filter(
      (task) => task.completed
    ).length;

  const pendingTasks =
    totalTasks - completedTasks;

  const progress =
    totalTasks === 0
      ? 0
      : Math.round(
          (completedTasks / totalTasks) * 100
        );

  // Filter Tasks
  const filteredTasks = tasks.filter((task) => {

    if (filter === "Completed") {
      return task.completed;
    }

    if (filter === "Pending") {
      return !task.completed;
    }

    return true;
  });

  return (

    <div
      className={`min-h-screen bg-cover bg-center flex items-center justify-center p-6 transition-all duration-500 ${
        darkMode
          ? "bg-gradient-to-br from-[#0f172a] via-[#312e81] to-[#111827]"
          : "bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100"
      }`}
      style={{
        backgroundImage: `url(${bgImage})`
      }}
    >

      {/* Main Glass Card */}
      <div
        className={`w-full max-w-5xl rounded-3xl shadow-2xl p-8 backdrop-blur-md border transition-all duration-500 ${
          darkMode
            ? "bg-white/10 border-white/20"
            : "bg-white/40 border-white/30"
        }`}
      >

        {/* Title */}
        <h1 className="text-6xl font-bold text-center text-white mb-8 tracking-tight drop-shadow-lg">
          Productivity Dashboard ✨
        </h1>

        {/* Dark Mode Button */}
        <div className="flex justify-center mb-8">

          <button
            onClick={() =>
              setDarkMode(!darkMode)
            }
            className={`px-6 py-3 rounded-2xl text-white shadow-lg transition-all duration-300 ${
              darkMode
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-purple-500 hover:bg-purple-600"
            }`}
          >
            {darkMode
              ? "☀️ Light Mode"
              : "🌙 Dark Mode"}
          </button>

        </div>

        {/* Task Input */}
        <TaskInput addTask={addTask} />

        {/* Timer */}
        <div className="mt-10">
          <Timer />
        </div>

        {/* Progress Section */}
        <div className="mt-10 text-white">

          <h2 className="text-3xl font-bold mb-4">
            Today's Progress 📊
          </h2>

          <p className="text-lg">
            {completedTasks} / {totalTasks} Tasks Completed
          </p>

          <p className="mt-2 text-lg">
            {progress}% Done
          </p>

          {/* Progress Bar */}
          <div className="w-full bg-white/20 rounded-full h-4 mt-4 overflow-hidden">

            <div
              className="bg-gradient-to-r from-pink-500 to-purple-500 h-4 rounded-full transition-all duration-500"
              style={{
                width: `${progress}%`
              }}
            ></div>

          </div>

        </div>

        {/* Filters */}
        <div className="flex gap-4 justify-center mt-10 mb-8">

          <button
            onClick={() => setFilter("All")}
            className="bg-white/20 text-white px-5 py-2 rounded-2xl backdrop-blur-md hover:bg-white/30 transition"
          >
            All
          </button>

          <button
            onClick={() => setFilter("Completed")}
            className="bg-green-500 text-white px-5 py-2 rounded-2xl hover:bg-green-600 transition"
          >
            Completed
          </button>

          <button
            onClick={() => setFilter("Pending")}
            className="bg-yellow-500 text-white px-5 py-2 rounded-2xl hover:bg-yellow-600 transition"
          >
            Pending
          </button>

        </div>

        {/* Tasks */}
        <ul>

          {filteredTasks.map((task) => {

            const originalIndex =
              tasks.indexOf(task);

            return (

              <li
                key={originalIndex}
                className={`flex justify-between items-center p-5 rounded-2xl mb-4 shadow-lg backdrop-blur-md border hover:scale-[1.02] transition-all duration-300 ${
                  darkMode
                    ? "bg-white/10 border-white/10"
                    : "bg-white/50 border-white/30"
                }`}
              >

                <span
                  onClick={() =>
                    toggleComplete(originalIndex)
                  }
                  style={{
                    textDecoration:
                      task.completed
                        ? "line-through"
                        : "none",

                    cursor: "pointer",

                    color:
                      task.priority === "High"
                        ? "#ff6b6b"
                        : task.priority === "Medium"
                        ? "#ffd166"
                        : "#06d6a0"
                  }}
                  className="text-lg"
                >
                  {task.text} ({task.category}) - {task.priority}
                </span>

                <button
                  onClick={() =>
                    deleteTask(originalIndex)
                  }
                  className="bg-red-500 text-white hover:bg-red-600 px-5 py-2 rounded-2xl shadow-lg transition"
                >
                  Delete
                </button>

              </li>
            );
          })}

        </ul>

        {/* Chart */}
        <div className="mt-10 backdrop-blur-md bg-white/10 rounded-3xl p-6">

          <ProgressChart
            completedTasks={completedTasks}
            pendingTasks={pendingTasks}
          />

        </div>

      </div>

    </div>
  );
}

export default App;