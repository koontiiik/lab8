'use strict';

const contract = (fn, ...types) => {
  const argTypes = types.slice(0, -1);
  const resultType = types[types.length - 1];
  return (...args) => {
    argTypes.forEach((type, i) => {
      if (args[i]?.constructor !== type) {
        throw new TypeError(`Argument ${i} should be ${type.name}`);
      }
    });
    const result = fn(...args);
    if (result?.constructor !== resultType) {
      throw new TypeError(`Result should be ${resultType.name}`);
    }
    return result;
  };
};

module.exports = { contract };
