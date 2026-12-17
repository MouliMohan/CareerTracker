
import { useState } from "react";
import API from "../services/api";
import "./ApplicationForm.css";

function ApplicationForm({ onApplicationAdded }) {
    const [formData, setFormData] = useState({
        company: "",
        role: "",
        location: "",
        salary: "",
        status: "Wishlist",
        jobType: "Full-time",
        jobLink: "",
        appliedDate: new Date().toISOString().split("T")[0],
        interviewDate: "",
        followUpDate: "",
        notes: ""
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.company.trim() || !formData.role.trim()) {
    setMessage("Company name and job role are required.");
    return;
}
if (formData.jobLink.trim()) {
    try {
        new URL(formData.jobLink);
    } catch {
        setMessage("Please enter a valid job URL.");
        return;
    }
}
if (
    formData.interviewDate &&
    formData.interviewDate < formData.appliedDate
) {
    setMessage("Interview date cannot be earlier than the applied date.");
    return;
}

if (
    formData.followUpDate &&
    formData.followUpDate < formData.appliedDate
) {
    setMessage("Follow-up date cannot be earlier than the applied date.");
    return;
}

if (
    formData.interviewDate &&
    formData.followUpDate &&
    formData.followUpDate < formData.interviewDate
) {
    setMessage("Follow-up date cannot be earlier than the interview date.");
    return;
}
        setLoading(true);
        setMessage("");

        try {
            await API.post("/applications", {
    ...formData,
    salary: formData.salary ? `${formData.salary} LPA` : ""
});

            setMessage("Application added successfully!");

            setFormData({
                company: "",
                role: "",
                location: "",
                salary: "",
                status: "Wishlist",
                jobType: "Full-time",
                jobLink: "",
                appliedDate: new Date().toISOString().split("T")[0],
                interviewDate: "",
                followUpDate: "",
                notes: ""
            });

            if (onApplicationAdded) {
                onApplicationAdded();
            }
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to save application. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="application-form-container">
            <div className="form-heading">
                <span className="form-label">CAREER MANAGEMENT</span>
                <h2>Add New Application</h2>
                <p>Keep track of your job opportunities in one place.</p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="form-section">
                    <h3>Company Information</h3>

                    <div className="form-grid">
                        <div className="form-group">
                            <label>Company Name *</label>
                            <input
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                placeholder="e.g. Google"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Job Role *</label>
                            <input
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                placeholder="e.g. Software Engineer"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Location</label>
                            <input
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="e.g. Bangalore"
                            />
                        </div>

                        <div className="form-group">
                            <label>Salary</label>
                            <input
    type="text"
    name="salary"
    value={formData.salary.replace(/\s*LPA$/i, "")}
    onChange={(e) => {
        const value = e.target.value;

        if (/^\d*\.?\d*$/.test(value)) {
            setFormData((previous) => ({
                ...previous,
                salary: value
            }));
        }
    }}
    placeholder="Enter salary (e.g. 1.5)"
/>
                        </div>
                    </div>
                </div>

                <div className="form-section">
                    <h3>Application Details</h3>

                    <div className="form-grid">
                        <div className="form-group">
                            <label>Application Status</label>
                            <select name="status" value={formData.status} onChange={handleChange}>
                                <option>Wishlist</option>
                                <option>Applied</option>
                                <option>Interview</option>
                                <option>Offer</option>
                                <option>Closed</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Job Type</label>
                            <select name="jobType" value={formData.jobType} onChange={handleChange}>
                                <option>Full-time</option>
                                <option>Internship</option>
                                <option>Part-time</option>
                                <option>Contract</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Applied Date</label>
                            <input
                                type="date"
                                name="appliedDate"
                                value={formData.appliedDate}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Interview Date</label>
                            <input
                                type="date"
                                name="interviewDate"
                                value={formData.interviewDate}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Follow-up Date</label>
                            <input
                                type="date"
                                name="followUpDate"
                                value={formData.followUpDate}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Job Posting Link</label>
                            <input
                                type="url"
                                name="jobLink"
                                value={formData.jobLink}
                                onChange={handleChange}
                                placeholder="https://company.com/careers"
                            />
                        </div>
                    </div>
                </div>

                <div className="form-section">
                    <h3>Additional Notes</h3>

                    <div className="form-group">
                        <label>Notes</label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Add interview details, recruiter information or reminders..."
                            rows="4"
                        />
                    </div>
                </div>

                {message && (
                    <p className="form-message">{message}</p>
                )}

                <div className="form-actions">
                    <button type="submit" disabled={loading}>
                        {loading ? "Saving..." : "Save Application"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default ApplicationForm;
