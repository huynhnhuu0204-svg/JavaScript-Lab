function calculateTotal(price, quantity, taxCallback) {
    var subtotal = price * quantity;
    var taxAmount = taxCallback(subtotal);
    return subtotal + taxAmount;
}

var itemPrice = 19.99;
var itemQty = 3;

var totalWithTax = calculateTotal(itemPrice, itemQty, function (amount) {
    return amount * 0.08;
});

document.write("<br>Subtotal: $" + (itemPrice * itemQty).toFixed(2));
document.write("<br>Total (including 8% tax): $" + totalWithTax.toFixed(2));

console.log("Subtotal:", (itemPrice * itemQty).toFixed(2));
console.log("Total with tax:", totalWithTax.toFixed(2));