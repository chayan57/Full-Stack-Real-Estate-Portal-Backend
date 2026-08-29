const Inquiry = require('../models/Inquiry');

exports.createInquiry = async (req, res) => {
  try {
    const inquiry = await Inquiry.create(req.body);
    res.status(201).json({ success: true, message: 'Inquiry sent successfully!', data: inquiry });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};