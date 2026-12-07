import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function SignUp() {
    const { signup } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (formData.password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setSubmitting(true);
        try {
            await signup({
                name: formData.name,
                email: formData.email,
                password: formData.password,
            });
            navigate("/signin", {
                state: { message: "Account created successfully! Please sign in." },
            });
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className="auth-wrapper">
            <h1 className="page-title">Sign Up</h1>

            {error && <div className="error-banner">{error}</div>}

            <form className="contact-form auth-card" onSubmit={handleSubmit}>
                <label>
                    Full Name
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                    />
                </label>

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
                    Password (min. 6 characters)
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </label>

                <label>
                    Confirm Password
                    <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                    />
                </label>

                <div className="button-row" style={{ marginTop: "8px" }}>
                    <button type="submit" className="btn btn-primary" disabled={submitting}>
                        {submitting ? "Creating..." : "Sign Up"}
                    </button>
                    <Link to="/signin" className="btn btn-tonal">
                        Already have an account?
                    </Link>
                </div>
            </form>
        </section>
    );
}

export default SignUp;