"use strict";

const sum = (a, b) => a + b;

const sub = (a, b) => a - b;

const multi = (a, b) => a * b;

const divide = (a, b) => (b === 0 ? "ERROR: Division by zero" : a / b);

const calculation = (a, b, operation) => {
  console.log(
    `Calculation of operation with ${a} and ${b} is: ${operation(a, b)}`,
  );
};

calculation(20, 5, divide);
calculation(44, 2, multi);
calculation(245, 244, sub);
calculation(1, 99, sum);
calculation(15, 0, divide);
