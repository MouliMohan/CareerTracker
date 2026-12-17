
function ApplicationDetails({ application, onClose }) {
    return (
        <div className="application-details">
            <div className="details-header">
                <h2>Application Details</h2>
                <button onClick={onClose}>Close</button>
            </div>

            <div className="details-grid">
                <div>
                    <strong>Company</strong>
                    <p>{application.company || "—"}</p>
                </div>

                <div>
                    <strong>Job Role</strong>
                    <p>{application.role || "—"}</p>
                </div>

                <div>
                    <strong>Location</strong>
                    <p>{application.location || "—"}</p>
                </div>

                <div>
                    <strong>Salary</strong>
                    <p>{application.salary || "—"}</p>
                </div>

                <div>
                    <strong>Status</strong>
                    <p>{application.status || "—"}</p>
                </div>

                <div>
                    <strong>Job Type</strong>
                    <p>{application.jobType || "—"}</p>
                </div>

                <div>
                    <strong>Applied Date</strong>
                    <p>{application.appliedDate ? new Date(application.appliedDate).toLocaleDateString() : "—"}</p>
                </div>

                <div>
                    <strong>Interview Date</strong>
                    <p>{application.interviewDate ? new Date(application.interviewDate).toLocaleDateString() : "—"}</p>
                </div>

                <div>
                    <strong>Follow-up Date</strong>
                    <p>{application.followUpDate ? new Date(application.followUpDate).toLocaleDateString() : "—"}</p>
                </div>

                <div>
                    <strong>Job Link</strong>
                    <p>
                        {application.jobLink ? (
                            <a href={application.jobLink} target="_blank" rel="noreferrer">
                                Open Job Link
                            </a>
                        ) : "—"}
                    </p>
                </div>

                <div className="details-notes">
                    <strong>Notes</strong>
                    <p>{application.notes || "No notes available."}</p>
                </div>
            </div>
        </div>
    );
}

export default ApplicationDetails;
