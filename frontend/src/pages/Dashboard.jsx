import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [name, setName] = useState("");
    const [msg, setMsg] = useState("");

    const loadProfile = async () => {
        const res = await api.get("/me");
        setUser(res.data);
        setName(res.data.name);
    };

    const updateProfile = async () => {
        await api.put("/me", { name });
        setMsg("Profile updated successfully ✅");
    };

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    useEffect(() => {
        loadProfile();
    }, []);

    if (!user) return <p>Loading...</p>;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white flex items-center justify-center">
            <div className="glass-card w-full max-w-md space-y-4">
                <h1 className="text-2xl font-semibold text-center">Dashboard</h1>

                {msg && <p className="text-green-400 text-sm">{msg}</p>}

                <div className="flex justify-between gap-3">
                    <button
                        onClick={() => navigate("/profile")}
                        className="btn-secondary"
                    >
                        Profile
                    </button>

                    <button
                        onClick={() => navigate("/tasks")}
                        className="btn-secondary"
                    >
                        Tasks
                    </button>

                    <button onClick={logout} className="btn-danger">
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
}
