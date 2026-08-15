"use strict";

const sum = function (a, b) {
  return a + b;
};

const sub = function (a, b) {
  return a - b;
};

const multi = function (a, b) {
  return a * b;
};

const divide = function (a, b) {
  if (b === 0) {
    return "ERROR: Division by zero";
  } else {
    return a / b;
  }
};

const calculation = function (a, b, operation) {
  console.log(
    `Calculation of operation with ${a} and ${b} is: ${operation(a, b)}`,
  );
};

calculation(20, 5, divide);
calculation(44, 2, multi);
calculation(245, 244, sub);
calculation(1, 99, sum);
calculation(15, 0, divide);
