const mongoose = require("mongoose");

const volunteerRequestSchema = new mongoose.Schema(
  {
    artisanId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    requiredSkill: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["Open", "Assigned", "Completed"],
      default: "Open",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "VolunteerRequest",
  volunteerRequestSchema
);
