import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <div className="flex justify-center items-center mt-56 flex-col">
            <h3 className="text-slate-900 font-bold text-2xl"> 404 Page Not Found </h3>
            <p className="text-slate-700"> The page you are looking for does not exist or may have not been routed yet</p>
            <Link to="/" className="bg-slate-900 text-white px-4 mt-2 rounded-lg"> Back to Home</Link>
        </div>
    )
}