
import mongoose from "mongoose";

const briefSchema = new mongoose.Schema(
  {
    originalRequest: {
      type: String,
      required: true,
      trim: true
    },

    confirmedRequirements: [
      {
        description: String,
        evidence: String,
        reason: String
      }
    ],

    unclearRequirements: [
      {
        description: String,
        evidence: String,
        reason: String
      }
    ],

    missingInformation: [
      {
        description: String,
        evidence: String,
        reason: String
      }
    ],

    draftBrief: {
      type: String,
      default: ""
    },

    deliverablesChecklist: [
      {
        type: String
      }
    ],

    clientQuestions: [
      {
        type: String
      }
    ]
  },
  {
    timestamps: true
  }
);

const Brief = mongoose.model("Brief", briefSchema);

export default Brief;
