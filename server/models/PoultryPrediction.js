// models/PoultryPrediction.js
import mongoose from "mongoose";

const PoultryPredictionSchema = new mongoose.Schema(
  {
    dailyRecord: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PoultryDailyRecord",
      required: true,
    },
    riskLevel: { type: String, enum: ["Low", "Medium", "High"], default: "Low" },
    probableDiseases: [String],
    recommendation: String,
  },
  { timestamps: true }
);

export default mongoose.model("PoultryPrediction", PoultryPredictionSchema);
