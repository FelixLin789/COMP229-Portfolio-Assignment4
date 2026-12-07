import { useEffect, useState } from "react";
import { projectsApi } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

const emptyProject = {
    title: "",
    firstname: "",
    lastname: "",
    email: "",
    completion: "",
    description: "",
};

const fallbackImages = [
    "/images/project-flight.svg",
    "/images/project-wordcards.svg",
    "/images/project-medication.svg",
];

function formatDate(dateString) {
    if (!dateString) return "In progress";
    return dateString.slice(0, 10);
}

function Projects() {
    const { isAdmin, isAuthenticated } = useAuth();

    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState(emptyProject);
    const [submitting, setSubmitting] = useState(false);

    const loadProjects = async () => {
        setLoading(true);
        setError("");
        try {
            const data = await projectsApi.list();
            setProjects(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProjects();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const startCreate = () => {
        setEditingId(null);
        setFormData(emptyProject);
        setShowForm(true);
        setError("");
        setSuccess("");
    };

    const startEdit = (project) => {
        setEditingId(project._id);
        setFormData({
            title: project.title || "",
            firstname: project.firstname || "",
            lastname: project.lastname || "",
            email: project.email || "",
            completion: project.completion ? project.completion.slice(0, 10) : "",
            description: project.description || "",
        });
        setShowForm(true);
        setError("");
        setSuccess("");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const cancelForm = () => {
        setShowForm(false);
        setEditingId(null);
        setFormData(emptyProject);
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
                await projectsApi.update(editingId, payload);
                setSuccess("Project updated successfully.");
            } else {
                await projectsApi.create(payload);
                setSuccess("Project created successfully.");
            }
            cancelForm();
            await loadProjects();
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this project?")) return;
        setError("");
        setSuccess("");
        try {
            await projectsApi.remove(id);
            if (editingId === id) cancelForm();
            setSuccess("Project deleted successfully.");
            await loadProjects();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <section>
            <div className="section-header">
                <h1 className="page-title">Projects</h1>
                {isAdmin && !showForm && (
                    <button type="button" className="btn btn-primary" onClick={startCreate}>
                        + Add Project
                    </button>
                )}
            </div>

            {!isAdmin && (
                <div className="info-banner">
                    {isAuthenticated
                        ? "Read-only mode: Signed in as User. Only Admin can add, edit, or delete projects."
                        : "Read-only mode: Sign in as Admin to add, edit, or delete projects."}
                </div>
            )}

            {success && <div className="success-banner">{success}</div>}
            {error && <div className="error-banner">{error}</div>}

            {isAdmin && showForm && (
                <form className="contact-form crud-form-card" onSubmit={handleSubmit}>
                    <h2>{editingId ? "Edit Project" : "Add New Project"}</h2>

                    <div className="form-row">
                        <label>
                            Project Title
                            <input
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="e.g. Flight Booking System"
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
                        Description
                        <textarea
                            name="description"
                            rows="4"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe the project, role, and outcome..."
                        />
                    </label>

                    <div className="crud-actions">
                        <button type="submit" className="btn btn-primary" disabled={submitting}>
                            {submitting ? "Saving..." : editingId ? "Update Project" : "Save Project"}
                        </button>
                        <button type="button" className="btn btn-tonal" onClick={cancelForm}>
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            {loading ? (
                <p className="muted">Loading projects...</p>
            ) : projects.length === 0 ? (
                <div className="mission-card">
                    <p className="muted">No projects found in the database yet.</p>
                </div>
            ) : (
                <div className="card-grid">
                    {projects.map((project, index) => (
                        <article key={project._id} className="card">
                            <img
                                src={fallbackImages[index % fallbackImages.length]}
                                alt={project.title}
                                className="card-image"
                            />
                            <div className="card-body">
                                <span className="chip">{formatDate(project.completion)}</span>
                                <h2>{project.title}</h2>
                                <p className="meta-text">
                                    <strong>Lead:</strong> {project.firstname} {project.lastname} ({project.email})
                                </p>
                                {project.description && <p>{project.description}</p>}

                                {isAdmin && (
                                    <div className="crud-actions">
                                        <button
                                            type="button"
                                            className="btn btn-tonal btn-sm"
                                            onClick={() => startEdit(project)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-danger btn-sm"
                                            onClick={() => handleDelete(project._id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}

export default Projects;