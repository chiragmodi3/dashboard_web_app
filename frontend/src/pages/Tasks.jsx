import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";


export default function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [search, setSearch] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editStatus, setEditStatus] = useState("pending");

    const navigate = useNavigate();

    const isSearching = search.trim().length > 0;

    const loadTasks = async () => {
        const res = await api.get(`/tasks?search=${search}`);
        setTasks(res.data);
    };

    const addTask = async () => {
        if (!title.trim()) return;
        await api.post("/tasks", {
            title,
            status: "pending",
        });
        setTitle("");
        loadTasks();
    };

    const startEdit = (task) => {
        setEditingId(task.id);
        setEditTitle(task.title);
        setEditStatus(task.status);
    };

    const updateTask = async () => {
        await api.put(`/tasks/${editingId}`, {
            title: editTitle,
            status: editStatus,
        });
        setEditingId(null);
        loadTasks();
    };

    const deleteTask = async (id) => {
        if (!window.confirm("Are you sure you want to delete this task?")) return;
        await api.delete(`/tasks/${id}`);
        loadTasks();
    };

    useEffect(() => {
        loadTasks();
    }, [search]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-indigo-900 text-white p-6">
            <div className="max-w-3xl mx-auto space-y-6">
                <h2 className="text-3xl font-bold">Your Tasks</h2>

                <div>
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="btn-secondary w-full"
                    >
                        Back to Dashboard
                    </button>
                </div>
                <br></br>

                <input
                    className="input w-full"
                    placeholder="Search tasks..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <div className="flex gap-2">
                    <input
                        className="input flex-1"
                        placeholder="New task"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <button className="btn-primary" onClick={addTask}>
                        Add
                    </button>
                </div>

                {tasks.length === 0 ? (
                    <p className="text-gray-400 text-center mt-6">
                        {isSearching
                            ? "No tasks match your search"
                            : "No tasks available. Create your first task 🚀"}
                    </p>
                ) : (
                    <ul className="space-y-3">
                        {tasks.map((t) => (
                            <li
                                key={t.id}
                                className="glass-card p-4 flex justify-between items-center"
                            >
                                {editingId === t.id ? (
                                    <div className="flex gap-2 w-full">
                                        <input
                                            className="input flex-1"
                                            value={editTitle}
                                            onChange={(e) =>
                                                setEditTitle(e.target.value)
                                            }
                                        />
                                        <select
                                            className="input"
                                            value={editStatus}
                                            onChange={(e) =>
                                                setEditStatus(e.target.value)
                                            }
                                        >
                                            <option value="pending">
                                                Pending
                                            </option>
                                            <option value="completed">
                                                Completed
                                            </option>
                                        </select>
                                        <button
                                            className="btn-primary"
                                            onClick={updateTask}
                                        >
                                            Save
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <div>
                                            <p
                                                className={`font-medium ${t.status === "completed"
                                                    ? "line-through text-green-400"
                                                    : ""
                                                    }`}
                                            >
                                                {t.title}
                                            </p>
                                            <span className="text-xs text-gray-400">
                                                {t.status}
                                            </span>
                                        </div>

                                        <div className="flex gap-2">
                                            <button
                                                className="btn-secondary"
                                                onClick={() => startEdit(t)}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                className="btn-danger"
                                                onClick={() => deleteTask(t.id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </>
                                )}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}
