/* Paths of the workshop, wherever it is installed. SWPAGE_REF can point to another copy of the widget. */
const path = require('path');
const ROOT = path.resolve(__dirname, '..') + '/';
const REF = (process.env.SWPAGE_REF ? path.resolve(process.env.SWPAGE_REF) : ROOT + 'reference/swpage') + '/';
module.exports = {ROOT, REF, FIXT: ROOT + 'test/fixtures/'};
