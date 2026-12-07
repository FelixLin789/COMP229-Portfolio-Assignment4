const STORAGE_KEY = "portfolio_auth";

export function getStoredAuth() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

export function saveStoredAuth(authData) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(authData));
}

export function clearStoredAuth() {
    localStorage.removeItem(STORAGE_KEY);
}

async function apiRequest(endpoint, options = {}) {
    const auth = getStoredAuth();
    const headers = {
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...(auth?.token ? { Authorization: `Bearer ${auth.token}` } : {}),
        ...options.headers,
    };

    const response = await fetch(endpoint, {
        ...options,
        headers,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.error || data.message || `Request failed (${response.status})`);
    }

    return data;
}

export const authApi = {
    signin: (credentials) =>
        apiRequest("/auth/signin", {
            method: "POST",
            body: JSON.stringify(credentials),
        }),
    signout: () => apiRequest("/auth/signout", { method: "GET" }),
    signup: (userData) =>
        apiRequest("/api/users", {
            method: "POST",
            body: JSON.stringify(userData),
        }),
};

export const contactsApi = {
    list: () => apiRequest("/api/contacts"),
    create: (payload) =>
        apiRequest("/api/contacts", { method: "POST", body: JSON.stringify(payload) }),
    update: (id, payload) =>
        apiRequest(`/api/contacts/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
    remove: (id) =>
        apiRequest(`/api/contacts/${id}`, { method: "DELETE" }),
};

export const projectsApi = {
    list: () => apiRequest("/api/projects"),
    create: (payload) =>
        apiRequest("/api/projects", { method: "POST", body: JSON.stringify(payload) }),
    update: (id, payload) =>
        apiRequest(`/api/projects/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
    remove: (id) =>
        apiRequest(`/api/projects/${id}`, { method: "DELETE" }),
};

export const qualificationsApi = {
    list: () => apiRequest("/api/qualifications"),
    create: (payload) =>
        apiRequest("/api/qualifications", { method: "POST", body: JSON.stringify(payload) }),
    update: (id, payload) =>
        apiRequest(`/api/qualifications/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
    remove: (id) =>
        apiRequest(`/api/qualifications/${id}`, { method: "DELETE" }),
};