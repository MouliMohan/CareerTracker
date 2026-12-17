
import { useState } from "react";
import API from "../services/api";

function EditApplicationForm({ application, onApplicationUpdated, onCancel }) {
    const [formData, setFormData] = useState({
        company: application.company || "",
        role: application.role || "",
        location: application.location || "",
        salary: (application.salary || "").replace(/\s*LPA$/i, ""),
        status: application.status || "Wishlist",
        jobType: application.jobType || "Full-time",
        jobLink: application.jobLink || "",
        appliedDate: application.appliedDate
            ? application.appliedDate.slice(0, 10)
            : "",
        interviewDate: application.interviewDate
            ? application.interviewDate.slice(0, 10)
            : "",
        followUpDate: application.followUpDate
            ? application.followUpDate.slice(0, 10)
            : "",
        notes: application.notes || ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

if (!formData.company.trim() || !formData.role.trim()) {
    setError("Company name and job role are required.");
    return;
}

if (formData.jobLink.trim()) {
    try {
        new URL(formData.jobLink);
    } catch {
        setError("Please enter a valid job URL.");
        return;
    }
}
if (
    formData.interviewDate &&
    formData.interviewDate < formData.appliedDate
) {
    setError("Interview date cannot be earlier than the applied date.");
    return;
}

if (
    formData.followUpDate &&
    formData.followUpDate < formData.appliedDate
) {
    setError("Follow-up date cannot be earlier than the applied date.");
    return;
}

if (
    formData.interviewDate &&
    formData.followUpDate &&
    formData.followUpDate < formData.interviewDate
) {
    setError("Follow-up date cannot be earlier than the interview date.");
    return;
}

setLoading(true);
setError("");

        try {
            const payload = {
    ...formData,
    salary: formData.salary ? `${formData.salary} LPA` : "",
    interviewDate: formData.interviewDate || null,
    followUpDate: formData.followUpDate || null
};
            await API.put(`/applications/${application._id}`, payload);
            await onApplicationUpdated();
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to update application."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="edit-application-form">
            <h2>Edit Application</h2>

            {error && <p className="form-error">{error}</p>}

            <div className="form-grid">
                {[
                    ["company", "Company"],
                    ["role", "Job Role"],
                    ["location", "Location"],
                    ["salary", "Salary"],
                    ["jobLink", "Job Link"]
                ].map(([name, label]) => (
                    <div className="form-group" key={name}>
                        <label>{label}</label>
                        <input
    type={name === "salary" ? "text" : "text"}
    name={name}
    value={name === "salary" ? formData.salary.replace(/\s*LPA$/i, "") : formData[name]}
    onChange={(e) => {
        if (name === "salary") {
            const value = e.target.value;

            if (/^\d*\.?\d*$/.test(value)) {
                setFormData((previous) => ({
                    ...previous,
                    salary: value
                }));
            }
        } else {
            handleChange(e);
        }
    }}
    required={name === "company" || name === "role"}
/>
                    </div>
                ))}

                <div className="form-group">
                    <label>Status</label>
                    <select name="status" value={formData.status} onChange={handleChange}>
                        {["Wishlist", "Applied", "Interview", "Offer", "Closed"].map(status => (
                            <option key={status} value={status}>{status}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Job Type</label>
                    <select name="jobType" value={formData.jobType} onChange={handleChange}>
                        {["Full-time", "Internship", "Part-time", "Contract"].map(type => (
                            <option key={type} value={type}>{type}</option>
                        ))}
                    </select>
                </div>

                {[
                    ["appliedDate", "Applied Date"],
                    ["interviewDate", "Interview Date"],
                    ["followUpDate", "Follow-up Date"]
                ].map(([name, label]) => (
                    <div className="form-group" key={name}>
                        <label>{label}</label>
                        <input
                            type="date"
                            name={name}
                            value={formData[name]}
                            onChange={handleChange}
                        />
                    </div>
                ))}

                <div className="form-group">
                    <label>Notes</label>
                    <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <div className="form-actions">
                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
                <button type="submit" disabled={loading}>
                    {loading ? "Saving..." : "Save Changes"}
                </button>
            </div>
        </form>
    );
}

export default EditApplicationForm;
