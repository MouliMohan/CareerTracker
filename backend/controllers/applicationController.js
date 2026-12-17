
const JobApplication = require("../models/JobApplication");

const escapeRegex = (value) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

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

        if (
            typeof company !== "string" ||
            !company.trim() ||
            typeof role !== "string" ||
            !role.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Company and job role are required"
            });
        }

        const existingApplication = await JobApplication.findOne({
            company: {
                $regex: `^${escapeRegex(company.trim())}$`,
                $options: "i"
            },
            role: {
                $regex: `^${escapeRegex(role.trim())}$`,
                $options: "i"
            }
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

        if (
            (appliedDate && Number.isNaN(applied.getTime())) ||
            (interviewDate && Number.isNaN(interview?.getTime())) ||
            (followUpDate && Number.isNaN(followUp?.getTime()))
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid application dates."
            });
        }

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
            appliedDate: appliedDate || undefined,
            interviewDate: interviewDate || null,
            followUpDate: followUpDate || null,
            notes
        });

        return res.status(201).json({
            success: true,
            message: "Job application created successfully",
            data: application
        });

    } catch (error) {
        console.error(error);

        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid application data."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

const getApplications = async (req, res) => {
    try {
        const applications = await JobApplication.find().sort({
            createdAt: -1
        });

        return res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });

    } catch (error) {
        console.error(error);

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

        return res.status(200).json({
            success: true,
            data: application
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

const updateApplication = async (req, res) => {
    try {
        const {
            company,
            role,
            appliedDate,
            interviewDate,
            followUpDate
        } = req.body;

        const currentApplication =
            await JobApplication.findById(req.params.id);

        if (!currentApplication) {
            return res.status(404).json({
                success: false,
                message: "Job application not found"
            });
        }

        if (
            (company !== undefined &&
                (typeof company !== "string" || !company.trim())) ||
            (role !== undefined &&
                (typeof role !== "string" || !role.trim()))
        ) {
            return res.status(400).json({
                success: false,
                message: "Company and job role cannot be empty."
            });
        }

        const finalCompany = company !== undefined
            ? company.trim()
            : currentApplication.company;

        const finalRole = role !== undefined
            ? role.trim()
            : currentApplication.role;

        const existingApplication = await JobApplication.findOne({
            _id: { $ne: req.params.id },
            company: {
                $regex: `^${escapeRegex(finalCompany)}$`,
                $options: "i"
            },
            role: {
                $regex: `^${escapeRegex(finalRole)}$`,
                $options: "i"
            }
        });

        if (existingApplication) {
            return res.status(409).json({
                success: false,
                message: "Another application with this company and role already exists."
            });
        }

        const finalAppliedDate = appliedDate !== undefined
            ? (appliedDate ? new Date(appliedDate) : new Date())
            : currentApplication.appliedDate;

        const finalInterviewDate = interviewDate !== undefined
            ? (interviewDate ? new Date(interviewDate) : null)
            : currentApplication.interviewDate;

        const finalFollowUpDate = followUpDate !== undefined
            ? (followUpDate ? new Date(followUpDate) : null)
            : currentApplication.followUpDate;

        if (
            Number.isNaN(finalAppliedDate.getTime()) ||
            (finalInterviewDate &&
                Number.isNaN(finalInterviewDate.getTime())) ||
            (finalFollowUpDate &&
                Number.isNaN(finalFollowUpDate.getTime()))
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid application dates."
            });
        }

        if (finalInterviewDate && finalInterviewDate < finalAppliedDate) {
            return res.status(400).json({
                success: false,
                message: "Interview date cannot be earlier than the applied date."
            });
        }

        if (finalFollowUpDate && finalFollowUpDate < finalAppliedDate) {
            return res.status(400).json({
                success: false,
                message: "Follow-up date cannot be earlier than the applied date."
            });
        }

        if (
            finalInterviewDate &&
            finalFollowUpDate &&
            finalFollowUpDate < finalInterviewDate
        ) {
            return res.status(400).json({
                success: false,
                message: "Follow-up date cannot be earlier than the interview date."
            });
        }

        const updatedApplication = await JobApplication.findByIdAndUpdate(
            req.params.id,
            {
                ...req.body,
                company: finalCompany,
                role: finalRole,
                appliedDate: finalAppliedDate,
                interviewDate: finalInterviewDate,
                followUpDate: finalFollowUpDate
            },
            {
                new: true,
                runValidators: true
            }
        );

        return res.status(200).json({
            success: true,
            message: "Job application updated successfully",
            data: updatedApplication
        });

    } catch (error) {
        console.error(error);

        if (
            error.name === "ValidationError" ||
            error.name === "CastError"
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid application data."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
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

        return res.status(200).json({
            success: true,
            message: "Job application deleted successfully"
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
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
