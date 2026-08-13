const { add, subtract, multiply, divide } = require("../../src/calculator");

describe("Calculator", () => {
  // test suite for add function
  describe("add", () => {
    it("should add two numbers", () => {
      const result = add(10, 30);
      console.log("result", result);
      expect(result).toBe(40);
    });
  });

  // test suite for subtract function
  describe("subtract", () => {
    it("should subtract two numbers", () => {
      const result = subtract(10, 20);
      console.log("result", result);
      expect(result).toBe(-10);
    });
  });

  // test suite for multiply function
  describe("multiply", () => {
    it("should multiply two numbers", () => {
      const result = multiply(10, 20);
      expect(result).toBe(200);
    });
  });

  // test suite for divide function
  describe("divide", () => {
    it("should divide two numbers", () => {
      const result = divide(10, 20);
      expect(result).toBe(0.5);
    });
  });
});
