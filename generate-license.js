const crypto = require('crypto');
const fs = require('fs');

const LICENSE_SECRET = 'JTT_SECURE_LICENSE_KEY_2026_!@#$';

const hardwareId = process.argv[2];

if (!hardwareId) {
  console.log('Usage: node generate-license.js <HARDWARE_ID>');
  console.log('Example: node generate-license.js 1234abcd-5678-efgh');
  process.exit(1);
}

const key = crypto.createHmac('sha256', LICENSE_SECRET).update(hardwareId).digest('hex');

fs.writeFileSync('license.key', key);
console.log('----------------------------------------------------');
console.log('SUCCESS: license.key generated!');
console.log('Hardware ID: ' + hardwareId);
console.log('License Key (Internal Hash): ' + key);
console.log('----------------------------------------------------');
console.log('Please send the generated "license.key" file to your client.');
console.log('Tell them to place it in the same folder as JTT-Portable.exe or their installation folder.');
