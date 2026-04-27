const Document = require('../models/Document');

exports.getRelevantDocs = async (question) => {
  const docs = await Document.find();

  return docs.filter(doc =>
    question.toLowerCase().includes(doc.title.toLowerCase())
  ).slice(0, 3);
};