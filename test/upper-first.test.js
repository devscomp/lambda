const assert = require('assert').strict;
const { upperFirst } = require('../src/utils/utils');

// Serverless-Devs/Serverless-Devs#596: the AWS SDK expects arrays of strings.
const input = {
  function: {
    vpcConfig: {
      securityGroupIds: ['sg-aaa', 'sg-bbb'],
      subnetIds: ['subnet-111'],
    },
    tags: [{ key: 'name', value: 'demo' }],
  },
};
const original = JSON.stringify(input);
const result = upperFirst(input);
assert.deepStrictEqual(result.Function.VpcConfig, {
  SecurityGroupIds: ['sg-aaa', 'sg-bbb'],
  SubnetIds: ['subnet-111'],
});
assert.deepStrictEqual(result.Function.Tags, [{ Key: 'name', Value: 'demo' }]);
assert.equal(JSON.stringify(input), original);

assert.deepStrictEqual(upperFirst({ values: [null, 0, true, '', ['x', { slot: 1 }]] }), {
  Values: [null, 0, true, '', ['x', { Slot: 1 }]],
});
assert.deepStrictEqual(upperFirst({ values: [] }), { Values: [] });
