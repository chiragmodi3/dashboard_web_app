import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Profile() {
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

        setTimeout(() => {
            navigate("/dashboard");
        }, 1200);
    };

    useEffect(() => {
        loadProfile();
    }, []);

    if (!user) return <p className="text-center mt-10">Loading...</p>;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center text-white">
            <div className="glass-card w-full max-w-md space-y-4">
                <h2 className="text-2xl font-semibold text-center">Profile</h2>

                <div>
                    <label className="text-sm text-gray-300">Email</label>
                    <input
                        value={user.email}
                        disabled
                        className="input bg-gray-700 cursor-not-allowed"
                    />
                </div>

                <div>
                    <label className="text-sm text-gray-300">Name</label>
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="input"
                    />
                </div>

                {msg && <p className="text-green-400 text-sm">{msg}</p>}

                <button onClick={updateProfile} className="btn-primary w-full">
                    Update Profile
                </button>

                <button
                    onClick={() => navigate("/dashboard")}
                    className="btn-secondary w-full"
                >
                    Back to Dashboard
                </button>
            </div>
        </div>
    );
}
