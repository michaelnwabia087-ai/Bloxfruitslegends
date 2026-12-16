import { Outlet, Navigate } from "react-router-dom";

export default function ChatLayout() {
    const token = localStorage.getItem("token") ||
    sessionStorage.getItem("token");

    if(!token) {
        return <Navigate to="login" replace />
    }

    return(
        <div className="min-h-screen bg-slate-100">
            <Outlet />
        </div>
    )
}