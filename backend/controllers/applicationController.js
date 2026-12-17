
const JobApplication = require("../models/JobApplication");

const createApplication = async (req, res) => {
    try {
        const {
            company,
            role,
            location,
            salary,
            status,
            jobType,
            jobLink,
            appliedDate,
            interviewDate,
            followUpDate,
            notes
        } = req.body;

        if (!company || !company.trim() || !role || !role.trim()) {
            return res.status(400).json({
                success: false,
                message: "Company and job role are required"
            });
        }

        const existingApplication = await JobApplication.findOne({
            company: { $regex: `^${company.trim()}$`, $options: "i" },
            role: { $regex: `^${role.trim()}$`, $options: "i" }
        });

        if (existingApplication) {
            return res.status(409).json({
                success: false,
                message: "This job application already exists."
            });
        }
            const applied = appliedDate ? new Date(appliedDate) : new Date();

const interview = interviewDate ? new Date(interviewDate) : null;

const followUp = followUpDate ? new Date(followUpDate) : null;

if (interview && interview < applied) {
    return res.status(400).json({
        success: false,
        message: "Interview date cannot be earlier than the applied date."
    });
}

if (followUp && followUp < applied) {
    return res.status(400).json({
        success: false,
        message: "Follow-up date cannot be earlier than the applied date."
    });
}

if (interview && followUp && followUp < interview) {
    return res.status(400).json({
        success: false,
        message: "Follow-up date cannot be earlier than the interview date."
    });
}
        const application = await JobApplication.create({
            company: company.trim(),
            role: role.trim(),
            location,
            salary,
            status,
            jobType,
            jobLink,
            appliedDate,
            interviewDate,
            followUpDate,
            notes
        });

        res.status(201).json({
            success: true,
            message: "Job application created successfully",
            data: application
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getApplications = async (req, res) => {
    try {
        const applications = await JobApplication.find().sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};





const updateApplication = async (req, res) => {
    try {
        const { company, role, appliedDate, interviewDate, followUpDate } = req.body;

        if (company && role) {
            const existingApplication = await JobApplication.findOne({
                _id: { $ne: req.params.id },
                company: { $regex: `^${company.trim()}$`, $options: "i" },
                role: { $regex: `^${role.trim()}$`, $options: "i" }
            });

            if (existingApplication) {
                return res.status(409).json({
                    success: false,
                    message: "Another application with this company and role already exists."
                });
            }
        }

        const currentApplication = await JobApplication.findById(req.params.id);

        if (!currentApplication) {
            return res.status(404).json({
                success: false,
                message: "Job application not found"
            });
        }

        const applied = appliedDate
            ? new Date(appliedDate)
            : currentApplication.appliedDate;

        const interview = interviewDate !== undefined
            ? (interviewDate ? new Date(interviewDate) : null)
            : currentApplication.interviewDate;

        const followUp = followUpDate !== undefined
            ? (followUpDate ? new Date(followUpDate) : null)
            : currentApplication.followUpDate;

        if (interview && interview < applied) {
            return res.status(400).json({
                success: false,
                message: "Interview date cannot be earlier than the applied date."
            });
        }

        if (followUp && followUp < applied) {
            return res.status(400).json({
                success: false,
                message: "Follow-up date cannot be earlier than the applied date."
            });
        }

        if (interview && followUp && followUp < interview) {
            return res.status(400).json({
                success: false,
                message: "Follow-up date cannot be earlier than the interview date."
            });
        }

        const application = await JobApplication.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        res.status(200).json({
            success: true,
            message: "Job application updated successfully",
            data: application
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};



const getApplicationById = async (req, res) => {
    try {
        const application = await JobApplication.findById(req.params.id);

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Job application not found"
            });
        }

        res.status(200).json({
            success: true,
            data: application
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteApplication = async (req, res) => {
    try {
        const application = await JobApplication.findByIdAndDelete(
            req.params.id
        );

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Job application not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Job application deleted successfully"
        });

    } catch (error) {
    if (error.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
}
};


module.exports = {
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication
};
