import { useEffect, useState } from "react";
import { qualificationsApi } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

const emptyQualification = {
    title: "",
    firstname: "",
    lastname: "",
    email: "",
    completion: "",
    description: "",
};

function formatDate(dateString) {
    if (!dateString) return "Ongoing";
    return dateString.slice(0, 10);
}

function Education() {
    const { isAdmin, isAuthenticated } = useAuth();

    const [qualifications, setQualifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState(emptyQualification);
    const [submitting, setSubmitting] = useState(false);

    const loadQualifications = async () => {
        setLoading(true);
        setError("");
        try {
            const data = await qualificationsApi.list();
            setQualifications(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadQualifications();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const startCreate = () => {
        setEditingId(null);
        setFormData(emptyQualification);
        setShowForm(true);
        setError("");
        setSuccess("");
    };

    const startEdit = (item) => {
        setEditingId(item._id);
        setFormData({
            title: item.title || "",
            firstname: item.firstname || "",
            lastname: item.lastname || "",
            email: item.email || "",
            completion: item.completion ? item.completion.slice(0, 10) : "",
            description: item.description || "",
        });
        setShowForm(true);
        setError("");
        setSuccess("");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const cancelForm = () => {
        setShowForm(false);
        setEditingId(null);
        setFormData(emptyQualification);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setSubmitting(true);

        const payload = {
            title: formData.title,
            firstname: formData.firstname,
            lastname: formData.lastname,
            email: formData.email,
            description: formData.description,
            ...(formData.completion ? { completion: formData.completion } : {}),
        };

        try {
            if (editingId) {
                await qualificationsApi.update(editingId, payload);
                setSuccess("Qualification updated successfully.");
            } else {
                await qualificationsApi.create(payload);
                setSuccess("Qualification added successfully.");
            }
            cancelForm();
            await loadQualifications();
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this qualification?")) return;
        setError("");
        setSuccess("");
        try {
            await qualificationsApi.remove(id);
            if (editingId === id) cancelForm();
            setSuccess("Qualification deleted successfully.");
            await loadQualifications();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <section>
            <div className="section-header">
                <h1 className="page-title">Education & Qualifications</h1>
                {isAdmin && !showForm && (
                    <button type="button" className="btn btn-primary" onClick={startCreate}>
                        + Add Qualification
                    </button>
                )}
            </div>

            {!isAdmin && (
                <div className="info-banner">
                    {isAuthenticated
                        ? "Read-only mode: Signed in as User. Only Admin can add, edit, or delete qualifications."
                        : "Read-only mode: Sign in as Admin to add, edit, or delete qualifications."}
                </div>
            )}

            {success && <div className="success-banner">{success}</div>}
            {error && <div className="error-banner">{error}</div>}

            {isAdmin && showForm && (
                <form className="contact-form crud-form-card" onSubmit={handleSubmit}>
                    <h2>{editingId ? "Edit Qualification" : "Add New Qualification"}</h2>

                    <div className="form-row">
                        <label>
                            Qualification / Degree Title
                            <input
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="e.g. Software Engineering Technology — Advanced Diploma"
                                required
                            />
                        </label>
                        <label>
                            Completion Date
                            <input
                                type="date"
                                name="completion"
                                value={formData.completion}
                                onChange={handleChange}
                            />
                        </label>
                    </div>

                    <div className="form-row">
                        <label>
                            First Name
                            <input
                                name="firstname"
                                value={formData.firstname}
                                onChange={handleChange}
                                required
                            />
                        </label>
                        <label>
                            Last Name
                            <input
                                name="lastname"
                                value={formData.lastname}
                                onChange={handleChange}
                                required
                            />
                        </label>
                    </div>

                    <label>
                        Email Address
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Description / Institution & Details
                        <textarea
                            name="description"
                            rows="4"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Institution, key courses, or achievements..."
                        />
                    </label>

                    <div className="crud-actions">
                        <button type="submit" className="btn btn-primary" disabled={submitting}>
                            {submitting ? "Saving..." : editingId ? "Update Qualification" : "Save Qualification"}
                        </button>
                        <button type="button" className="btn btn-tonal" onClick={cancelForm}>
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            {loading ? (
                <p className="muted">Loading qualifications...</p>
            ) : qualifications.length === 0 ? (
                <div className="mission-card">
                    <p className="muted">No qualifications found in the database yet.</p>
                </div>
            ) : (
                <ul className="timeline">
                    {qualifications.map((item) => (
                        <li key={item._id} className="timeline-item">
                            <span className="timeline-date">{formatDate(item.completion)}</span>
                            <h2>{item.title}</h2>
                            <p className="meta-text">
                                <strong>Holder:</strong> {item.firstname} {item.lastname} · {item.email}
                            </p>
                            {item.description && <p>{item.description}</p>}

                            {isAdmin && (
                                <div className="crud-actions">
                                    <button
                                        type="button"
                                        className="btn btn-tonal btn-sm"
                                        onClick={() => startEdit(item)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleDelete(item._id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default Education;