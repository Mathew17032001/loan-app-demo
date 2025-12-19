function calculateMonthly(amount, rate, term) {
    let r = (rate / 100) / 12;
    if (r === 0) return amount / term;
    return (amount * r) / (1 - Math.pow(1 + r, -term));
}

document.getElementById("calcBtn").addEventListener("click", () => {
    let amount = parseFloat(document.getElementById("amount").value);
    let term = parseInt(document.getElementById("term").value);
    let rate = parseFloat(document.getElementById("rate").value);

    if (!amount || amount <= 0) {
        document.getElementById("result").textContent = "Enter valid loan amount.";
        return;
    }

    let monthly = calculateMonthly(amount, rate, term);
    
    document.getElementById("result").textContent =
        `Monthly Payment: ₦${monthly.toFixed(2)}`;

    document.getElementById("summary").innerHTML = `
        <strong>Loan Amount:</strong> ₦${amount}<br>
        <strong>Months:</strong> ${term}<br>
        <strong>Interest Rate:</strong> ${rate}%<br><br>
        <strong>Monthly Pay:</strong> ₦${monthly.toFixed(2)}
    `;
});

document.getElementById("submitBtn").addEventListener("click", () => {
    alert("Demo application submitted — No data is saved. (This is only a demo project.)");
});
