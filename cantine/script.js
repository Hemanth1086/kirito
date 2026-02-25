function calculateBill() {

    let prices = {
        tea: 15,
        biscuit: 10,
        samosa: 20,
        idli: 30,
        dosa: 40,
        lunch: 100,
        coffee: 20
    };

    let subtotal = 0;
    let billDetails = "<h3>Bill Details</h3>";

    for (let item in prices) {

        let quantity = parseInt(document.getElementById(item).value);

        if (quantity > 0) {
            let total = quantity * prices[item];
            subtotal += total;
            billDetails += `${item} x ${quantity} = ₹${total}<br>`;
        }
    }

    let gst = subtotal * 0.05;
    let finalTotal = subtotal + gst;

    billDetails += `<hr>`;
    billDetails += `Subtotal = ₹${subtotal}<br>`;
    billDetails += `GST (5%) = ₹${gst.toFixed(2)}<br>`;
    billDetails += `<strong>Final Amount = ₹${finalTotal.toFixed(2)}</strong>`;

    document.getElementById("bill").innerHTML = billDetails;
}