document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("orderForm");

    if (!form) return;

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const data = new FormData(form);

        let dishCount = 0;

        for (let i = 1; i <= 4; i++) {

            const dish = data.get("dish" + i).trim();
            const quantity = data.get("quantity" + i);

            if (dish !== "" || quantity !== "") {

                if (dish === "" || quantity === "" ||
                    Number(quantity) < 1) {

                    alert("Please enter both dish name and valid quantity for Dish " + i);
                    return;
                }

                dishCount++;
            }
        }

        if (dishCount === 0) {
            alert("Please enter at least one dish.");
            return;
        }

        const name = data.get("customerName");

        document.getElementById("message").innerHTML =
            "Thank you, " + name +
            "! Your order registration was successful.";

        form.reset();

    });

});