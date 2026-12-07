import { useEffect, useState } from "react";
import { contactsApi } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

const emptyContactForm = {
    firstname: "",
    lastname: "",
    contactNumber: "",
    email: "",
    message: "",
};

function Contact() {
    const { isAdmin } = useAuth();

    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [contactForm, setContactForm] = useState(emptyContactForm);
    const [editingId, setEditingId] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const loadContacts = async () => {
        setLoading(true);
        setError("");
        try {
            const data = await contactsApi.list();
            setContacts(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isAdmin) loadContacts();
    }, [isAdmin]);

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setContactForm((prev) => ({ ...prev, [name]: value }));
    };

    const startEdit = (contact) => {
        setEditingId(contact._id);
        setContactForm({
            firstname: contact.firstname || "",
            lastname: contact.lastname || "",
            contactNumber: contact.contactNumber || "",
            email: contact.email || "",
            message: contact.message || "",
        });
        setError("");
        setSuccess("");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const cancelEdit = () => {
        setEditingId(null);
        setContactForm(emptyContactForm);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setSuccess("");
        setSubmitting(true);

        try {
            if (editingId) {
                await contactsApi.update(editingId, contactForm);
                setSuccess("Contact updated successfully.");
            } else {
                await contactsApi.create(contactForm);
                setSuccess("Contact saved to database successfully.");
            }
            cancelEdit();
            await loadContacts();
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this contact?")) return;
        setError("");
        setSuccess("");
        try {
            await contactsApi.remove(id);
            if (editingId === id) cancelEdit();
            setSuccess("Contact deleted successfully.");
            await loadContacts();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <section>
            <h1 className="page-title">Contact Me</h1>

            {success && <div className="success-banner">{success}</div>}
            {error && <div className="error-banner">{error}</div>}

            <div className={isAdmin ? "contact-layout" : undefined}>
                <aside className="contact-panel">
                    <h2>Contact Information</h2>
                    <p><strong>Name:</strong> Wenbo Lin</p>
                    <p>
                        <strong>Email:</strong>{" "}
                        <a href="mailto:wenbolin488@gmail.com">wenbolin488@gmail.com</a>
                    </p>
                    <p><strong>Location:</strong> Toronto, ON</p>
                </aside>

                {isAdmin && (
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <h2>{editingId ? "Edit Contact Entry" : "Add New Contact"}</h2>

                        <div className="form-row">
                            <label>
                                First Name
                                <input
                                    name="firstname"
                                    value={contactForm.firstname}
                                    onChange={handleInputChange}
                                    required
                                />
                            </label>
                            <label>
                                Last Name
                                <input
                                    name="lastname"
                                    value={contactForm.lastname}
                                    onChange={handleInputChange}
                                    required
                                />
                            </label>
                        </div>

                        <div className="form-row">
                            <label>
                                Contact Number
                                <input
                                    type="tel"
                                    name="contactNumber"
                                    value={contactForm.contactNumber}
                                    onChange={handleInputChange}
                                />
                            </label>
                            <label>
                                Email Address
                                <input
                                    type="email"
                                    name="email"
                                    value={contactForm.email}
                                    onChange={handleInputChange}
                                    required
                                />
                            </label>
                        </div>

                        <label>
                            Message
                            <textarea
                                name="message"
                                rows="4"
                                value={contactForm.message}
                                onChange={handleInputChange}
                            />
                        </label>

                        <div className="crud-actions">
                            <button type="submit" className="btn btn-primary" disabled={submitting}>
                                {submitting ? "Saving..." : editingId ? "Update Contact" : "Save Contact"}
                            </button>
                            {editingId && (
                                <button type="button" className="btn btn-tonal" onClick={cancelEdit}>
                                    Cancel Edit
                                </button>
                            )}
                        </div>
                    </form>
                )}
            </div>

            {isAdmin && <div style={{ marginTop: "40px" }}>
                <h2>Saved Contacts</h2>
                {loading ? (
                    <p className="muted">Loading contacts...</p>
                ) : contacts.length === 0 ? (
                    <div className="mission-card">
                        <p className="muted">No contact records found in the database yet.</p>
                    </div>
                ) : (
                    <div className="card-grid">
                        {contacts.map((contact) => (
                            <article key={contact._id} className="card">
                                <div className="card-body">
                                    <h2>
                                        {contact.firstname} {contact.lastname}
                                    </h2>
                                    <p className="meta-text">
                                        <strong>Email:</strong> {contact.email}
                                    </p>
                                    {contact.contactNumber && (
                                        <p className="meta-text">
                                            <strong>Phone:</strong> {contact.contactNumber}
                                        </p>
                                    )}
                                    {contact.message && <p>{contact.message}</p>}

                                    <div className="crud-actions">
                                        <button
                                            type="button"
                                            className="btn btn-tonal btn-sm"
                                            onClick={() => startEdit(contact)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-danger btn-sm"
                                            onClick={() => handleDelete(contact._id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>}
        </section>
    );
}

export default Contact;
