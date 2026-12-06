require('dotenv').config();
const mongoose = require('mongoose');

console.log('URI host part:', (process.env.MONGO_URI || '').split('@')[1]);

mongoose
  .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 15000, family: 4 })
  .then(() => {
    console.log('✅ Connected. Atlas accepts this URI.');
    process.exit(0);
  })
  .catch((err) => {
    console.error('❌ Failed:', err.message);
    process.exit(1);
  });