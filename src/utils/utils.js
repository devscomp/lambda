const _ = require('lodash');

function sleep (ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

function randomStr () {
  return ('0'.repeat(8) + parseInt(Math.pow(2, 40) * Math.random()).toString(32)).slice(-8);
}

function upperFirst(inputs) {
  if (_.isArray(inputs)) return inputs.map(upperFirst);
  if (!_.isPlainObject(inputs)) return inputs;

  return _.transform(inputs, function(result, value, key) {
    result[_.upperFirst(key)] = upperFirst(value);
  }, {});
}

module.exports = {
  sleep,
  randomStr,
  upperFirst,
}