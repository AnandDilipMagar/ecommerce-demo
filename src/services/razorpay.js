export const handlePayment = (product) => {
    const options = {
        key: "rzp_test_T4Y7OQCqLCZ36b",
        amount: Math.round(product.price * 85 * 100),
        currency: "INR",
        name: "Shopping Cart",
        description: product.title,

        handler: function (response) {
            alert(
                `Payment Successful! Payment ID: ${response.razorpay_payment_id}`
            );
        },

        theme: {
            color: "#7c3aed",
        },
    };
    const razor = new window.Razorpay(options);

    razor.open();
};