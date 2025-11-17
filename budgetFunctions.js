// budgetFunctions.js

function calculateTax(amount) {
    const taxRate = 0.20;
    return amount * taxRate;
}

function convertToUpperCase(inputString) {
    return inputString.toUpperCase();
}

function findMaximum(num1, num2) {
    return Math.max(num1, num2);
}

function isPalindrome(str) {
    const cleanStr = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleanStr === cleanStr.split('').reverse().join('');
}

function calculateDiscountedPrice(originalPrice, discountPercentage) {
    const discountAmount = originalPrice * (discountPercentage / 100);
    return originalPrice - discountAmount;
}

// Test functions (optional - you can remove these before final submission)
console.log("Testing calculateTax:", calculateTax(100));
console.log("Testing convertToUpperCase:", convertToUpperCase("hello"));
console.log("Testing findMaximum:", findMaximum(5, 10));
console.log("Testing isPalindrome:", isPalindrome("race car"));
console.log("Testing calculateDiscountedPrice:", calculateDiscountedPrice(100, 20));