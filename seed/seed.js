require('dotenv').config();
const mongoose = require('mongoose');
const Document = require('../models/Document');

const data = [
  { title: "Refund Policy", content: "Refunds in 5-7 days", tags: ["refund"] },
  { title: "Shipping", content: "Delivery in 3-5 days", tags: ["shipping"] },
  { title: "Cancel", content: "Cancel within 24 hours", tags: ["cancel"] },
  { title: "Support", content: "24/7 support", tags: ["support"] },
  { title: "Warranty", content: "1 year warranty", tags: ["warranty"] }
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Document.deleteMany();
  await Document.insertMany(data);
  console.log("Seed done");
  process.exit();
})();
seed();