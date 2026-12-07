import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function SignIn() {
    const { signin } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [formData, setFormData] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const infoMessage = location.state?.message;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSubmitting(true);
        try {
            const data = await signin(formData);
            navigate("/", {
                state: {
                    bannerMessage: `Welcome back, ${data.user.name} (${data.user.role})!`,
                },
            });
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className="auth-wrapper">
            <h1 className="page-title">Sign In</h1>

            {infoMessage && <div className="success-banner">{infoMessage}</div>}
            {error && <div className="error-banner">{error}</div>}

            <form className="contact-form auth-card" onSubmit={handleSubmit}>
                <label>
                    Email Address
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                    />
                </label>

                <label>
                    Password
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        required
                    />
                </label>

                <div className="button-row" style={{ marginTop: "8px" }}>
                    <button type="submit" className="btn btn-primary" disabled={submitting}>
                        {submitting ? "Signing in..." : "Sign In"}
                    </button>
                    <Link to="/signup" className="btn btn-tonal">
                        Create an Account
                    </Link>
                </div>
            </form>
        </section>
    );
}

export default SignIn;