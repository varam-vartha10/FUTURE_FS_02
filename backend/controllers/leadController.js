const Lead = require("../models/Lead");

// Get all leads
exports.getLeads = async (req, res) => {
  const leads = await Lead.find();
  res.json(leads);
};

// Create lead
exports.createLead = async (req, res) => {
  const lead = await Lead.create(req.body);
  res.json(lead);
};

// Update lead
exports.updateLead = async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(lead);
};

// Delete lead
exports.deleteLead = async (req, res) => {
  await Lead.findByIdAndDelete(req.params.id);

  res.json({
    message: "Lead deleted successfully"
  });
};