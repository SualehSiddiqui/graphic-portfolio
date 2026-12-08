
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    Store,
    Ticket,
    ExternalLink,
    LogOut,
} from "lucide-react";
import "./AdminSidebar.css";
import Cookies from "js-cookie"

const AdminSidebar = () => {
    const navigate = useNavigate();

    const menuItems = [
        {
            name: "Manage Testimonials",
            path: "/admin/testimonials",
            icon: Store,
        },
    ];

    const handleLogout = () => {
        Cookies.remove("user")
        Cookies.remove("token")
        navigate("/admin/login")
    }

    return (
        <aside className="admin-sidebar">
            <Link to="/" className="admin-logo">
                Artistry<span> Worlds</span>
                <small>ADMIN PANEL</small>
            </Link>

            <div className="sidebar-divider" />

            <p className="sidebar-label">MENU</p>

            <nav className="sidebar-nav">
                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end
                            className={({ isActive }) =>
                                `sidebar-link ${isActive ? "active" : ""}`
                            }
                        >
                            <Icon size={19} strokeWidth={1.8} />
                            <span>{item.name}</span>
                        </NavLink>
                    );
                })}
            </nav>

            <div className="sidebar-bottom">
                <a
                    href="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sidebar-link"
                >
                    <ExternalLink size={19} strokeWidth={1.8} />
                    <span>View Website</span>
                </a>

                <button className="sidebar-link logout-link" onClick={handleLogout}>
                    <LogOut size={19} strokeWidth={1.8} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default AdminSidebar;
