import "./AdminLayout.css";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "../AdminSidebar";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";

const AdminLayout = ({ children }) => {
    const navigate = useNavigate();
    const { status, isChecking } = useSelector(state => state.auth);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!isChecking) {
            if (!status)
                navigate('/admin/login')

            setLoading(false);
        }
    }, [status, isChecking, navigate])

    return loading ? <>Loading...</> :
        <div className="admin-layout">
            <AdminSidebar />
            <main className="admin-main">
                {children}
            </main>
        </div>;
};

export default AdminLayout;