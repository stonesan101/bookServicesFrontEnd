import {Link, useLocation} from "react-router-dom";
import {Home, BookOpen, Settings} from "lucide-react";
import {useAuth} from "../context/AuthContext";
import {useNavigate} from "react-router-dom";

function Navigation() {
    const location = useLocation();
    const {user, isAuthenticated, logout} = useAuth();
    const navigate = useNavigate();

    const isManagePage = location.pathname === "/manage";
    const pageTitle = isManagePage ? "Manage Books" : "Catalog";

    function handleLogout() {
        logout();
        navigate("/", {replace: true});
    }

    return (<header className="app-header">
            <Link to="/" className="brand">
                <BookOpen size={32} strokeWidth={2.2}/>
                <span className="brand-text">{pageTitle}</span>
            </Link>
            <nav>
                <Link to="/">Catalog</Link>
                <Link to="/manage">Manage Books</Link>
                {isAuthenticated ? (<div className="nav-auth">
                        <span className="nav-username">
                        Welcome, {user.username}
                        </span>
                        <button
                            className="signout-button"
                            onClick={handleLogout}
                        >
                            Sign Out
                        </button>
                    </div>) : (<Link to="/signin" className="nav-link">
                    Sign In
                </Link>)}
            </nav>
        </header>);
}

export default Navigation;