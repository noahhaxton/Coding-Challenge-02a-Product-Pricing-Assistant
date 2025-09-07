const productName = "Bananas";
const costPerUnit = 1.00;
const basePrice = 0.50;
const discountRate = 0.10;
const salesTaxRate = 0.07;
const fixedMonthlyCosts = 1000;

let discountedPrice = basePrice * (1 - discountRate);
let finalPriceWithTax = discountedPrice * (1 + salesTaxRate);
let profitPerUnit = finalPriceWithTax - costPerUnit;
let breakEvenUnits = Math.ceil(fixedMonthlyCosts / profitPerUnit);
let isProfitablePerUnit = profitPerUnit > 0;

console.log("=== Product Pricing Assistant ===");
console.log("Product: " + productName);
console.log("Discounted Price (before tax): $" + discountedPrice.toFixed(2));
console.log("Final Price (with tax): $" + finalPriceWithTax.toFixed(2));
console.log("Profit per Unit: $" + profitPerUnit.toFixed(2));
console.log("Break-Even Units: " + breakEvenUnits);
console.log("Profitable per Unit? " + isProfitablePerUnit);