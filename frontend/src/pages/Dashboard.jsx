
import { useEffect, useState } from "react";
import API from "../services/api";
import ApplicationForm from "../components/ApplicationForm";
import EditApplicationForm from "../components/EditApplicationForm";
import ApplicationDetails from "../components/ApplicationDetails";
import StatusChart from "../components/StatusChart";

function Dashboard() {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [jobTypeFilter, setJobTypeFilter] = useState("All");
    const [editingApplication, setEditingApplication] = useState(null);
    const [viewingApplication, setViewingApplication] = useState(null);
    const [sortOrder, setSortOrder] = useState("newest");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(5);

    const fetchApplications = async () => {
    try {
        setLoading(true);
        setError("");

        const response = await API.get("/applications");

        setApplications(response.data.data);
    } catch (error) {
        console.error("Error fetching applications:", error);

        setError(
            error.response?.data?.message ||
            "Failed to load applications. Please try again."
        );
    } finally {
        setLoading(false);
    }
};

    useEffect(() => {
        fetchApplications();
    }, []);
    useEffect(() => {
    setCurrentPage(1);
}, [searchTerm, statusFilter, jobTypeFilter, sortOrder]);

const handleExportCSV = () => {
    const headers = [
        "Company",
        "Role",
        "Location",
        "Salary",
        "Status",
        "Job Type",
        "Job Link",
        "Applied Date",
        "Interview Date",
        "Follow-up Date",
        "Notes"
    ];

    const escapeCsvValue = (value) => {
        let text = String(value ?? "");

        if (/^[\s]*[=+\-@]/.test(text)) {
            text = `'${text}`;
        }

        return `"${text.replace(/"/g, '""')}"`;
    };

    const rows = applications.map((app) => [
        app.company,
        app.role,
        app.location,
        app.salary,
        app.status,
        app.jobType,
        app.jobLink,
        app.appliedDate,
        app.interviewDate,
        app.followUpDate,
        app.notes
    ]);

    const csvContent = [
        headers,
        ...rows
    ]
        .map((row) =>
            row.map(escapeCsvValue).join(",")
        )
        .join("\n");

    const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "CareerTrack_Applications.csv";
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 0);
};


    const stats = [
        { title: "Total Applications", value: applications.length, icon: "▦", className: "stat-total" },
        { title: "Wishlist", value: applications.filter(app => app.status === "Wishlist").length, icon: "☆", className: "stat-wishlist" },
        { title: "Applied", value: applications.filter(app => app.status === "Applied").length, icon: "↗", className: "stat-applied" },
        { title: "Interviews", value: applications.filter(app => app.status === "Interview").length, icon: "◷", className: "stat-interview" },
        { title: "Offers", value: applications.filter(app => app.status === "Offer").length, icon: "✓", className: "stat-offer" },
        { title: "Closed", value: applications.filter(app => app.status === "Closed").length, icon: "×", className: "stat-closed" }
    ];
const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
        "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    try {
        await API.delete(`/applications/${id}`);

        setApplications((prevApplications) =>
            prevApplications.filter((app) => app._id !== id)
        );
        alert("Application deleted successfully!");
    } catch (error) {
        console.error("Delete error:", error);
        alert("Failed to delete application.");
    }
};

const handleStatusChange = async (id, newStatus) => {
    try {
        await API.put(`/applications/${id}`, {
            status: newStatus
        });

        await fetchApplications();
    } catch (error) {
        console.error("Status update error:", error);
        alert("Failed to update application status.");
    }
};

const filteredApplications = applications.filter((app) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
        (app.company || "").toLowerCase().includes(search) ||
        (app.role || "").toLowerCase().includes(search);

    const matchesStatus =
        statusFilter === "All" || app.status === statusFilter;

    const matchesJobType =
        jobTypeFilter === "All" || app.jobType === jobTypeFilter;

    return matchesSearch && matchesStatus && matchesJobType;
});

const sortedApplications = [...filteredApplications].sort((a, b) => {
    if (sortOrder === "newest") {
        return new Date(b.createdAt) - new Date(a.createdAt);
    }

    if (sortOrder === "oldest") {
        return new Date(a.createdAt) - new Date(b.createdAt);
    }

    if (sortOrder === "company-az") {
        return a.company.localeCompare(b.company);
    }

    if (sortOrder === "company-za") {
        return b.company.localeCompare(a.company);
    }

    return 0;
});
const totalPages = Math.ceil(
    sortedApplications.length / itemsPerPage
);
useEffect(() => {
    if (currentPage > totalPages) {
        setCurrentPage(Math.max(1, totalPages));
    }
}, [currentPage, totalPages]);

const startIndex = (currentPage - 1) * itemsPerPage;

const paginatedApplications = sortedApplications.slice(
    startIndex,
    startIndex + itemsPerPage
);
    if (loading && applications.length === 0) {
    return <div className="empty-state">Loading CareerTrack...</div>;
}
    if (error) {
    return (
        <div className="error-message">
            <p>{error}</p>
            <button onClick={fetchApplications}>
                Try Again
            </button>
        </div>
    );
}

    return (
        <div className="dashboard-layout">

            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-logo">C</div>
                    <h2>CareerTracker</h2>
                </div>

                <p className="sidebar-label">WORKSPACE</p>

                <nav className="sidebar-nav">
                    <a href="#dashboard" className="sidebar-link active">
                        <span className="sidebar-icon">▦</span>
                        <span>Dashboard</span>
                    </a>

                    <a href="#applications" className="sidebar-link">
                        <span className="sidebar-icon">▤</span>
                        <span>Applications</span>
                    </a>

                    <a
                        href="#add-application"
                        className="sidebar-link"
                        onClick={(e) => {
                            e.preventDefault();
                            setShowForm(true);
                        }}
                    >
                        <span className="sidebar-icon">＋</span>
                        <span>Add Application</span>
                    </a>
                </nav>

                <div className="sidebar-footer">
                    <div className="profile">
                        <div className="profile-avatar">M</div>
                        <div className="profile-info">
                            <h4>My Workspace</h4>
                            <p>Job Seeker</p>
                        </div>
                    </div>
                </div>
            </aside>

            <main className="main-content">

                <header className="topbar">
                    <div>
                        <h1>Dashboard Overview</h1>
                        <p>Welcome back! Here's your career progress at a glance.</p>
                    </div>

                    <button
                        className="add-application-btn"
                        onClick={() => setShowForm(!showForm)}
                    >
                        {showForm ? "Close Form" : "+ Add Application"}
                    </button>
                    <button
    className="add-application-btn"
    onClick={handleExportCSV}
    disabled={applications.length === 0}
>
    Export CSV
</button>
                </header>

                {error && (
                    <div className="form-message">
                        {error}
                        <button onClick={fetchApplications}>Retry</button>
                    </div>
                )}

                {showForm && (
                    <ApplicationForm
                        onApplicationAdded={fetchApplications}
                    />
                )}
                {editingApplication && (
    <EditApplicationForm
        key={editingApplication._id}
        application={editingApplication}
        onApplicationUpdated={async () => {
            await fetchApplications();
            setEditingApplication(null);
        }}
        onCancel={() => setEditingApplication(null)}
    />
)}
{viewingApplication && (
    <ApplicationDetails
        application={viewingApplication}
        onClose={() => setViewingApplication(null)}
    />
)}

                <section id="dashboard">
                    <h2 className="section-heading">Application Statistics</h2>

                    <div className="stats-grid">
                        {stats.map((stat) => (
                            <div className={`stat-card ${stat.className}`} key={stat.title}>
                                <div className="stat-card-top">
                                    <h3>{stat.title}</h3>
                                    <div className="stat-icon">{stat.icon}</div>
                                </div>
                                <strong>{stat.value}</strong>
                            </div>
                        ))}
                    </div>
                </section>
                <StatusChart applications={applications} />
                {sortedApplications.length > 0 && (
    <div className="pagination">
        <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
        >
            Previous
        </button>

        <span>
            Page {currentPage} of {totalPages}
        </span>

        <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
        >
            Next
        </button>
    </div>
)}
                <section className="applications-panel" id="applications">

                    <div className="panel-header">
                        <h2>Recent Applications</h2>
                        <span className="application-count">
                            {filteredApplications.length} Records
                        </span>
                    </div>

                    <div className="application-filters">
                        <input
                            type="text"
                            placeholder="Search company or job role..."
                            value={searchTerm}
                            
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <select
    value={sortOrder}
    onChange={(e) => setSortOrder(e.target.value)}
>
    <option value="newest">Newest First</option>
    <option value="oldest">Oldest First</option>
    <option value="company-az">Company (A-Z)</option>
    <option value="company-za">Company (Z-A)</option>
</select>

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="All">All Status</option>
                            <option value="Wishlist">Wishlist</option>
                            <option value="Applied">Applied</option>
                            <option value="Interview">Interview</option>
                            <option value="Offer">Offer</option>
                            <option value="Closed">Closed</option>
                        </select>
                    </div>

                    {applications.length === 0 ? (
                        <div className="empty-state">
                            No applications yet. Add your first job application!
                        </div>
                    ) : filteredApplications.length === 0 ? (
                        <div className="empty-state">
                            No matching applications found.
                        </div>
                    ) : (
                        <div className="table-wrapper">
                            <table className="application-table">
                                <thead>
                                    <tr>
                                        <th>Company & Role</th>
                                        <th>Location</th>
                                        <th>Job Type</th>
                                        <th>Status</th>
                                        <th>Salary</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {paginatedApplications.map((app) => (
                                        <tr key={app._id}>
    <td>
        <div className="company-name">{app.company}</div>
        <div className="job-role">{app.role}</div>
    </td>
    <td>{app.location || "—"}</td>
    <td>{app.jobType || "—"}</td>
    <td>
    <select
        className="status-select"
        value={app.status}
        onChange={(e) =>
            handleStatusChange(app._id, e.target.value)
        }
    >
        {["Wishlist", "Applied", "Interview", "Offer", "Closed"].map(
            (status) => (
                <option key={status} value={status}>
                    {status}
                </option>
            )
        )}
    </select>
</td>
    <td>{app.salary || "—"}</td>
    <td>
        <button
    className="view-button"
    onClick={() => setViewingApplication(app)}
>
    View
</button>

<button
    className="edit-button"
    onClick={() => {
        setShowForm(false);
        setEditingApplication(app);
    }}
>
    Edit
</button>
        <button
            className="delete-button"
            onClick={() => handleDelete(app._id)}
        >
            Delete
        </button>
    </td>
</tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                </section>

            </main>
        </div>
    );
}

export default Dashboard;
