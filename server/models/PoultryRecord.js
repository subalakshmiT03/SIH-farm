const mongoose = require("mongoose");

const deathSymptomSchema = new mongoose.Schema({
  name: { type: String, required: true },
  count: { type: Number, required: true }
});

const eggQualitySchema = new mongoose.Schema({
  thinShell: Boolean,
  broken: Boolean,
  smallSize: Boolean,
  notes: String
});

const vaccinatedSchema = new mongoose.Schema({
  status: { type: Boolean, default: false },
  vaccineName: String
});

const poultryRecordSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: Date, required: true },
    deaths: { type: Number, default: 0 },
    deathSymptoms: [deathSymptomSchema],
    feedConsumption: { type: String, enum: ["Normal", "Less", "More"] },
    waterConsumption: { type: String, enum: ["Normal", "Less", "More"] },
    eggsCollected: { type: Number, default: 0 },
    eggQuality: eggQualitySchema,
    shedTemperature: Number,
    litterCondition: { type: String, enum: ["Dry", "Moist", "Wet"] },
    vaccinated: vaccinatedSchema,
    outsidersEntered: { type: Boolean, default: false },
    alerts: [String]
  },
  { timestamps: true }
);

module.exports = mongoose.model("PoultryRecord", poultryRecordSchema);
