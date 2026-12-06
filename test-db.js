require('dotenv').config({ override: true });
const mongoose = require('mongoose');

const uri = process.env.MONGO_URI;

function fail(message) {
  console.error(`❌ ${message}`);
  process.exit(1);
}

if (!uri) {
  fail('MONGO_URI is not set.');
}

if (!uri.startsWith('mongodb+srv://')) {
  fail('MONGO_URI must start with mongodb+srv://.');
}

if ((uri.match(/@/g) || []).length !== 1) {
  fail('MONGO_URI must contain exactly one @ character.');
}

if (/[ "'\r\n]/.test(uri)) {
  fail('MONGO_URI must not contain spaces, quotes, or line breaks.');
}

const address = uri.slice('mongodb+srv://'.length).split('@')[0];
const separator = address.indexOf(':');
const username = separator === -1 ? address : address.slice(0, separator);
const password = separator === -1 ? '' : address.slice(separator + 1);

if (username !== 'shindetejas1707_db_user') {
  fail('MONGO_URI username must be shindetejas1707_db_user.');
}

if (/[@:\/#?%]/.test(password)) {
  console.warn('⚠️ password contains reserved characters');
}

const afterAt = uri.slice(uri.indexOf('@') + 1);
const host = afterAt.split(/[/?#]/)[0];
const path = afterAt.slice(host.length).split(/[?#]/)[0];
const database = path.replace(/^\//, '') || '(not specified)';

console.log(`Host: ${host}`);
console.log(`Database: ${database}`);

function safeErrorMessage(message) {
  let safeMessage = String(message);

  safeMessage = safeMessage.split(uri).join('mongodb+srv://******@******');
  if (password) {
    safeMessage = safeMessage.split(password).join('******');
  }

  return safeMessage;
}

mongoose
  .connect(uri, { serverSelectionTimeoutMS: 15000, family: 4 })
  .then(async () => {
    console.log('✅ Connected. Atlas accepts this URI.');
    await mongoose.disconnect();
    process.exit(0);
  })
  .catch((error) => {
    console.error(`❌ ${safeErrorMessage(error.message)}`);
    process.exit(1);
  });
