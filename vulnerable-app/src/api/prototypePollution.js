// Intentionally vulnerable JavaScript patterns: Prototype Pollution, ReDoS, and NoSQL Injection.

// RG-APP-032: Prototype Pollution via unguarded recursive object merge (CWE-1321)
function unsafeMerge(target, source) {
  for (const key of Object.keys(source)) {
    if (source[key] && typeof source[key] === "object") {
      if (!target[key]) {
        target[key] = {};
      }
      unsafeMerge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

// RG-QLT-010: Regular Expression Denial of Service (ReDoS) nested quantifier (CWE-1333)
function validateTagFormat(input) {
  const catastrophicRegex = /^([a-zA-Z0-9]+)+$/;
  return catastrophicRegex.test(String(input));
}

// RG-APP-033: NoSQL Injection — passing raw request body directly into Mongo-style query (CWE-943)
async function findAccountUnsafe(usersCollection, req) {
  return usersCollection.findOne(req.body);
}

module.exports = { unsafeMerge, validateTagFormat, findAccountUnsafe };
