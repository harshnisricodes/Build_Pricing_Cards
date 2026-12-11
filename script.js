
// GET BILLING BUTTONS
const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");

// GET ALL PRICES AND BILLING LABELS
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");

// FUNCTION TO CHANGE BILLING PERIOD
function setPeriod(period) {

    // UPDATE ALL PLAN PRICES
    prices.forEach(function(price) {
        price.textContent = Number(
            price.dataset[period]
        ).toLocaleString("en-IN");
    });

    // UPDATE BILLING LABELS
    units.forEach(function(unit) {
        unit.textContent =
            period === "monthly" ? "per month" : "per year";
    });

    // UPDATE BUTTON STYLES AND ACCESSIBILITY
    monthlyButton.classList.toggle(
        "active", period === "monthly"
    );

    yearlyButton.classList.toggle(
        "active", period === "yearly"
    );

    monthlyButton.setAttribute(
        "aria-pressed", String(period === "monthly")
    );

    yearlyButton.setAttribute(
        "aria-pressed", String(period === "yearly")
    );
}

// MONTHLY BUTTON CLICK
monthlyButton.addEventListener("click", function() {
    setPeriod("monthly");
});

// YEARLY BUTTON CLICK
yearlyButton.addEventListener("click", function() {
    setPeriod("yearly");
});

// DEFAULT BILLING PERIOD
setPeriod("monthly");

console.log("NOVA Pricing Website Loaded Successfully!");
