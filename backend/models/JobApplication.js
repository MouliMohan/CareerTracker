
const mongoose = require("mongoose");

const jobApplicationSchema = new mongoose.Schema(
    {
        company: {
            type: String,
            required: true,
            trim: true
        },

        role: {
            type: String,
            required: true,
            trim: true
        },

        location: {
            type: String,
            default: ""
        },

        salary: {
            type: String,
            default: ""
        },

        status: {
            type: String,
            enum: ["Wishlist", "Applied", "Interview", "Offer", "Closed"],
            default: "Wishlist"
        },

        jobType: {
            type: String,
            enum: ["Full-time", "Internship", "Part-time", "Contract"],
            default: "Full-time"
        },

        jobLink: {
    type: String,
    default: "",
    trim: true,
    validate: {
        validator: function (value) {
            if (!value) return true;

            try {
                const url = new URL(value);
                return url.protocol === "http:" || url.protocol === "https:";
            } catch {
                return false;
            }
        },
        message: "Job link must be a valid HTTP or HTTPS URL."
    }
},

        appliedDate: {
            type: Date,
            default: Date.now
        },

        interviewDate: {
            type: Date,
            default: null
        },

        followUpDate: {
            type: Date,
            default: null
        },

        notes: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("JobApplication", jobApplicationSchema);
