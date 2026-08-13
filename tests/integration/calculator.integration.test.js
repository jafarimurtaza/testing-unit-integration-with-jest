// tests/integration/calculator.integration.test.js

const { add, subtract, multiply, divide } = require("../../src/calculator");

describe("Calculator Integration Test", () => {
  it("should perform a complete calculation", () => {
    const sum = add(10, 20); // 30 correct.
    const multiplied = multiply(sum, 2); // buggy function.
    const divided = divide(multiplied, 5);
    const result = subtract(divided, 2);

    expect(result).toBe(10);
  });
});
