"use strict";

function sum(a, b) {
  return a + b;
}

function sub(a, b) {
  return a - b;
}

function multi(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    return "ERROR: Division by zero";
  } else {
    return a / b;
  }
}

function calculation(a, b, operation) {
  console.log(
    `Calculation of operation with ${a} and ${b} is: ${operation(a, b)}`,
  );
}

calculation(20, 5, divide);
calculation(44, 2, multi);
calculation(245, 244, sub);
calculation(1, 99, sum);
calculation(15, 0, divide);
