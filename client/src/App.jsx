import { useEffect, useState } from "react";
import { MdOutlineDeleteOutline } from "react-icons/md";
function App() {
  const [newTask, setNewTask] = useState("");
  // const [tasks, setTasks] = useState([{ text: "joo", completed: false }]);
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const addTask = async () => {
    if (newTask.trim()) {
      // setTasks([...tasks, { text: newTask, completed: false }]);
      // setNewTask("");

      const res = await fetch("http://localhost:3000/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: newTask, completed: false }),
      });
      const data = await res.json();
      setTasks([...tasks, data]);
      setNewTask("");
    }
  };
  const deleteTask = async (id) => {
    await fetch(`http://localhost:3000/tasks/${id}`, { method: "DELETE" });

    setTasks(tasks.filter(task => task._id !== id));
  };
  const toggleTask = async (task) => {
    try {
      const res = await fetch(`http://localhost:3000/tasks/${task._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ completed: !task.completed }),
      });

      const updated = await res.json();

      // تحديث الـ state بناءً على الـ _id
      setTasks(tasks.map((t) => (t._id === updated._id ? updated : t)));
    } catch (err) {
      console.log("Toggle Error:", err);
    }
  };

  // useEffect(() => {
  //   localStorage.setItem("tasks", JSON.stringify(tasks));
  // }, [tasks]);

  useEffect(() => {
    fetch("http://localhost:3000/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, []);

  return (
    <div className="p-4 rounded shadow w-full h-dvh">
      <div className="w-full h-[90%] bg-white text-black p-5">
        <div className="container flex gap-2 justify-center items-center">
          <input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            type="text"
            className="input w-full text-white"
          />
          <button className="btn btn-primary" onClick={addTask}>
            Add Task
          </button>
        </div>

        {tasks.map((task) => {
          return (
            <div key={task._id} className="flex flex-col justify-center items-center">
              <div className="card bg-black border w-full mt-4 text-white">
                <div
                  className=" flex flex-row items-center justify-between "
                >
                  <input
                    onChange={() => toggleTask(task)}
                    checked={task.completed}
                    type="checkbox"
                    className="checkbox bg-white text-black ml-3"
                  ></input>
                  <h1
                    className={` ${
                      task.completed ? "line-through" : "text-white"
                    } `}
                  >
                    {task.text}
                  </h1>
                  <MdOutlineDeleteOutline
                    className="text-4xl mr-3 cursor-pointer"
                    onClick={() => deleteTask(task._id)}
                  />
                </div>
              </div>
            </div>
          );
        })}
        {tasks.length === 0 && (
          <p className="text-center text-slate-500 mt-8">
            No tasks yet. Add one to get started!
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
