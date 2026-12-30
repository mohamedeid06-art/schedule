// The site's own content files as one script, for the seed-*.js tools:
// data.js (timetable and structure), defaults.js (content), questions.js (Marketing).
const fs = require('fs');
const path = require('path');

module.exports = ['data.js', 'defaults.js', 'questions.js']
  .map((name) => fs.readFileSync(path.join(__dirname, '..', name), 'utf8')).join('\n');
