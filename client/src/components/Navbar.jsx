import { Link, NavLink, useNavigate } from "react-router-dom";
import Logo from "./Logo.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About Me" },
    { path: "/education", label: "Education" },
    { path: "/projects", label: "Projects" },
    { path: "/services", label: "Services" },
    { path: "/contact", label: "Contact Me" },
];

function Navbar() {
    const { user, isAuthenticated, isAdmin, signout } = useAuth();
    const navigate = useNavigate();

    const handleSignOut = async () => {
        await signout();
        navigate("/", { state: { bannerMessage: "You have signed out." } });
    };

    return (
        <header className="navbar">
            <Link to="/" className="brand">
                <Logo size={42} />
                <span>Wenbo Lin</span>
            </Link>

            <nav className="nav-right" aria-label="Main navigation">
                <ul className="nav-links">
                    {navLinks.map((link) => (
                        <li key={link.path}>
                            <NavLink to={link.path}>{link.label}</NavLink>
                        </li>
                    ))}
                </ul>

                <div className="nav-auth">
                    {isAuthenticated ? (
                        <>
                            <span className={`role-badge ${isAdmin ? "role-admin" : "role-user"}`}>
                                {user.name} · {user.role.toUpperCase()}
                            </span>
                            <button type="button" className="btn btn-outlined btn-sm" onClick={handleSignOut}>
                                Sign Out
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink to="/signin" className="btn btn-tonal btn-sm">
                                Sign In
                            </NavLink>
                            <NavLink to="/signup" className="btn btn-primary btn-sm">
                                Sign Up
                            </NavLink>
                        </>
                    )}
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
