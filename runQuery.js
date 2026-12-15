// The driver returns promises. Keep the application's error-first callbacks,
// including synchronous validation errors thrown while starting a query.
const { callbackify } = require('node:util');

module.exports = callbackify(async function runQuery(query) {
    return query();
});
