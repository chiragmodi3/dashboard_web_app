import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [form, setForm] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();

        if (!form.email || !form.password) {
            setError("All fields required");
            return;
        }

        try {
            const res = await api.post("/auth/login", {
                email: form.email,
                password: form.password
            });
            localStorage.setItem("token", res.data.access_token);
            navigate("/dashboard");
        } catch {
            setError("Invalid credentials");
        }
    };

    return (
        <div>
            <h2>Login</h2>
            {error && <p>{error}</p>}
            <form onSubmit={submit}>
                <input
                    placeholder="Email"
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                <button>Login</button>
            </form>

            <p style={{ marginTop: "10px" }}>
                Don’t have an account?{" "}
                <span
                    style={{ color: "blue", cursor: "pointer" }}
                    onClick={() => navigate("/signup")}
                >
                    Signup
                </span>
            </p>
        </div>
    );
}
