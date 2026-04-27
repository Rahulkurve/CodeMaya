const Document = require('../models/Document');

exports.getDocs = async (req, res) => {
  const docs = await Document.find();
  res.json(docs);
};