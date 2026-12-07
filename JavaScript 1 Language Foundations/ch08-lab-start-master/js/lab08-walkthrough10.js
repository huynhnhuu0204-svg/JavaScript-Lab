var orderLiteral = {
    product: "Camera",
    price: 250,
    quantity: 2,
    total: function () {
        return this.price * this.quantity;
    },
    output: function () {
        document.write("<br>Product: " + this.product +
            " | Price: $" + this.price.toFixed(2) +
            " | Qty: " + this.quantity +
            " | Total: $" + this.total().toFixed(2));
    }
};

orderLiteral.output();
console.log("orderLiteral.total (function ref):", orderLiteral.total);
console.log("orderLiteral.total():", orderLiteral.total());

function Order(product, price, quantity) {
    this.product = product;
    this.price = price;
    this.quantity = quantity;
    this.total = function () {
        return this.price * this.quantity;
    };
    this.output = function () {
        document.write("<br>Order -> " + this.product +
            " | Unit Price: $" + this.price.toFixed(2) +
            " | Quantity: " + this.quantity +
            " | Total: $" + this.total().toFixed(2));
    };
}

var example1 = new Order("Lens", 120.5, 2);
var example2 = new Order("Tripod", 75, 1);

example1.output();
example2.output();