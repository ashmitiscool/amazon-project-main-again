import { formatCurrency } from "../../scripts/utils/money.js";

console.log('Test suite: formatCurrency')

console.log('converts cents to dollars (general case)')
if(formatCurrency(2095) === '20.95') {
  console.log('Passed');
} else {
  console.log('Failed');
}

console.log('works with 0')
if(formatCurrency(0) === '0.00') {
  console.log('Passed');
} else {
  console.log('Failed');
}

console.log('rounds off to the nearest decimal (2 cases)')
if(formatCurrency(2000.5) === '20.01') {
  console.log('Passed');
} else {
  console.log('Failed');
}

if(formatCurrency(2000.4) === '20.00') {
  console.log('Passed');
} else {
  console.log('Failed');
}