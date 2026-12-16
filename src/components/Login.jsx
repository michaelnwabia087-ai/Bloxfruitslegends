import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { connectSocket } from "../services/socket";

export default function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await fetch(
                "https://messagingapp-rz6e.onrender.com/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            // Save token based on Remember Me
            const storage = rememberMe ? localStorage : sessionStorage;

            storage.setItem("token", data.token);
            storage.setItem("user", JSON.stringify(data.user));

            // Connect to Socket.IO
            connectSocket(data.token);

            // Redirect to chat dashboard
            navigate("/chat");

        } catch (err) {
            setError(err.message || "Something went wrong. Try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 mt-6">
            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">

                <h2 className="text-3xl font-bold text-slate-900 mb-3">
                    Welcome back
                </h2>

                <p className="text-center text-gray-500 mb-8">
                    Login to your account
                </p>

                {error && (
                    <div className="bg-red-100 text-red-600 p-3 rounded-lg text-sm mb-5">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-slate-700 mb-2"
                        >
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            id="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-slate-900"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-slate-700 mb-2"
                        >
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            id="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-slate-900"
                        />
                    </div>

                    <div className="flex items-center justify-between text-sm">

                        <label
                            htmlFor="rememberme"
                            className="flex items-center gap-2 text-slate-700"
                        >
                            <input
                                type="checkbox"
                                name="rememberme"
                                id="rememberme"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                            />
                            Remember me
                        </label>

                        <a href="#" className="text-blue-600 hover:underline">
                            Forgot Password?
                        </a>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-slate-900 text-white py-3 rounded-lg font-semibold hover:bg-slate-950 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p className="text-center text-sm text-gray-600 mt-6">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="text-blue-600 font-semibold hover:underline"
                    >
                        Sign up
                    </Link>
                </p>

            </div>
        </div>
    );
}