const mongoose = require('mongoose');

const tenderSchema = new mongoose.Schema({
  bolpatraId: { type: Number, unique: true, required: true },
  title: { type: String, required: true },
  public_entity_name: { type: String },
  district: { type: String },
  notice_category: { type: String },
  publishing_date: { type: Date },
  submission_date: { type: Date },
  remaining_days: { type: Number },
  procurement_type: { type: Array },
  project_category: { type: Array },
  image: { type: String },
  status: { type: String, default: 'OPEN' },
  transparencyScore: { type: Number, default: 100 },
  rawPayload: { type: Object },
  lastSynced: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Tender', tenderSchema);
