import "./AdminLogin.css";

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowLeft, LockKeyhole } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { show, hide } from "../../Store/spinnerSlice.js";
import { login as authLogin } from "../../Store/authSlice.js";
import Swal from "sweetalert2";
import authService from "../../Services/Auth.js";
import Cookies from "js-cookie";

const AdminLogin = () => {

    const [showPassword, setShowPassword] = useState(false);
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { status, isChecking } = useSelector(state => state.auth);

    useEffect(() => {
        if (!isChecking && status) {
            navigate('/admin/testimonials');
        }
    }, [status, navigate, isChecking]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch(show());

        try {
            const response = await authService.loginUser(name, password);

            Cookies.set('user', JSON.stringify(response.user));
            Cookies.set('token', response.token);

            dispatch(authLogin(response.user));
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: error.message
            });
        } finally {
            dispatch(hide());
        }
    };

    return (
        <div className="admin-login-page">

            <div className="login-decoration login-decoration-one" />
            <div className="login-decoration login-decoration-two" />

            <div className="admin-login-container">
                {/* Login Card */}
                <div className="admin-login-card">

                    <div className="login-icon">
                        <LockKeyhole size={23} strokeWidth={1.6} />
                    </div>

                    <div className="login-heading">
                        <p>ADMIN PORTAL</p>
                        <h1>Welcome back</h1>
                        <span>
                            Sign in to manage your website and offers.
                        </span>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="login-form-group">
                            <label htmlFor="admin-email">Name</label>

                            <input
                                id="admin-name"
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="login-form-group">
                            <label htmlFor="admin-password">Password</label>

                            <div className="password-input-wrapper">
                                <input
                                    id="admin-password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    aria-label={
                                        showPassword ? "Hide password" : "Show password"
                                    }
                                >
                                    {showPassword ? (
                                        <EyeOff size={18} />
                                    ) : (
                                        <Eye size={18} />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Submit */}
                        <button type="submit" className="login-submit-btn">
                            Sign In
                            <span>→</span>
                        </button>

                    </form>

                    <div className="login-card-footer">
                        <LockKeyhole size={13} />
                        <span>Authorized administrators only</span>
                    </div>

                </div>

                {/* Back to Website */}
                <Link to="/" className="back-to-website">
                    <ArrowLeft size={15} />
                    Back to Website
                </Link>
            </div>
        </div>
    );
};

export default AdminLogin;
