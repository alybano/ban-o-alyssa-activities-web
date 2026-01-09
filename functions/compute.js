export const sum = (num1, num2) => num1 + num2;

export const subtract = (num1, num2) => num1 - num2;

export const multiply = (num1, num2) => num1 * num2;

export const divide = (num1, num2) => {
  if (num2 === 0) {
    return "Cannot divide by zero";
  }
  return num1 / num2;
};
