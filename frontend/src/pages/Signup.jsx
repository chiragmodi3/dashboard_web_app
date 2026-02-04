import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    const validate = () => {
        const newErrors = {};

        if (!form.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!form.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!emailRegex.test(form.email)) {
            newErrors.email = "Invalid email format";
        }

        if (!form.password) {
            newErrors.password = "Password is required";
        } else if (!passwordRegex.test(form.password)) {
            newErrors.password =
                "Password Min 8 chars, uppercase, lowercase, number & special char required";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const submit = async (e) => {
        e.preventDefault();

        if (!validate()) return;

        try {
            await api.post("/auth/signup", form);
            navigate("/");
        } catch (err) {
            setErrors({
                api: err.response?.data?.detail || "Signup failed",
            });
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 to-slate-900 text-white">
            <div className="glass-card w-full max-w-md p-8 space-y-6">
                <h2 className="text-3xl font-semibold text-center">
                    Create Account
                </h2>

                {errors.api && (
                    <p className="text-red-400 text-sm text-center">
                        {errors.api}
                    </p>
                )}

                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <input
                            className="input"
                            placeholder="Full Name"
                            value={form.name}
                            onChange={(e) =>
                                setForm({ ...form, name: e.target.value })
                            }
                        />
                        {errors.name && (
                            <p className="text-red-400 text-sm mt-1">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <div>
                        <input
                            className="input"
                            placeholder="Email"
                            value={form.email}
                            onChange={(e) =>
                                setForm({ ...form, email: e.target.value })
                            }
                        />
                        {errors.email && (
                            <p className="text-red-400 text-sm mt-1">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div>
                        <input
                            type="password"
                            className="input"
                            placeholder="Password"
                            value={form.password}
                            onChange={(e) =>
                                setForm({ ...form, password: e.target.value })
                            }
                        />
                        {errors.password && (
                            <p className="text-red-400 text-sm mt-1">
                                {errors.password}
                            </p>
                        )}
                    </div>

                    <button className="btn-primary w-full">
                        Signup
                    </button>
                </form>

                <p style={{ marginTop: "10px" }}>
                    Already have an account?{" "}
                    <span
                        style={{ color: "blue", cursor: "pointer" }}
                        onClick={() => navigate("/")}
                    >
                        Login
                    </span>
                </p>
            </div>
        </div>
    );
}
