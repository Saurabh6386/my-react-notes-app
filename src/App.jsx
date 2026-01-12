import { useState, useEffect } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function handlesubmit(e) {
    e.preventDefault();
    if (title && detail) {
      const copytask = [...tasks];
      copytask.push({ title, detail });
      setTasks(copytask);
      setTitle("");
      setDetail("");
    } else {
      alert("Please Enter Something First");
    }
  }

  function handledelete(indx) {
    console.log(tasks[indx]);

    const copytask = [...tasks];

    copytask.splice(indx, 1);
    setTasks(copytask);
  }

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center py-12">
      <form
        onSubmit={handlesubmit}
        className="w-full max-w-3xl flex flex-col gap-6 p-6 bg-white/5 border border-white/10 rounded-lg"
      >
        <input
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
          type="text"
          className="w-full box-border px-6 py-3 border border-white/20 rounded-lg bg-transparent placeholder-gray-400 text-gray-100 focus:outline-none focus:ring-0 focus:border-indigo-400 transition-colors duration-150"
          placeholder="Enter Notes Heading"
        />

        <textarea
          onChange={(e) => {
            setDetail(e.target.value);
          }}
          value={detail}
          className="w-full box-border px-6 py-4 border border-white/20 rounded-lg bg-transparent placeholder-gray-400 text-gray-100 focus:outline-none focus:ring-0 focus:border-indigo-400 transition-colors duration-150 h-44 resize-none"
          placeholder="Write Details"
        />

        <button className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-lg text-lg font-medium transition-colors">
          Add Note
        </button>
      </form>

      <div className="w-full max-w-5xl mt-8 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 px-4">
        {tasks.map((elm, indx) => {
          return (
            <div
              key={indx}
              className="border rounded-lg bg-white p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-start min-h-40"
            >
              <h3 className="text-center font-semibold text-xl mb-2 text-gray-800 uppercase">
                {elm.title}
              </h3>
              <p className="p-2 text-sm text-gray-600 wrap-break-words whitespace-normal">{elm.detail}</p>
              <h2
                onClick={() => handledelete(indx)}
                className="cursor-pointer mt-auto bg-red-500 text-white py-2 px-4 rounded self-center hover:bg-red-600 transition-colors"
              >
                Delete
              </h2>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
