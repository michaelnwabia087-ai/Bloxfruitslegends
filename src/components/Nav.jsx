import { Link } from "react-router-dom";
import '../assets/css/Nav.css'
export default function nave() {
    const links = [
        {
            linkText: "Home",
            link: "/"
        },
        {
            linkText: "About",
            link: "/about"
        },
        {
            linkText: "Blogs",
            link: "/blogs"
        },
        {
            linkText: "Contact",
            link: "/contact"
        },
        {
            linkText: "Login",
            link: "/login"
        },
        {
            linkText: "Signup",
            link: "/signup"
        },
    ]
    return(
        <header className="nav-header">
            <div className="nav-container">
                <Link className="logo">MikeDev</Link>
                <nav>
                    <ul className="nav-links">
                        {links.map((item) =>(
                            <li> key={item.link}
                                <Link to={item.link} className="nav-link">
                                {item.linkText} 
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    )
}