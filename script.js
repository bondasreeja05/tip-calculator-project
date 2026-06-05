function calculateTip() {

    let bill = Number(document.getElementById("bill").value);

    let tip = Number(document.getElementById("tip").value);

    let people = Number(document.getElementById("people").value);

    let tipAmount = (bill * tip) / 100;

    let totalBill = bill + tipAmount;

    let perPerson = totalBill / people;

    document.getElementById("result").innerHTML =
    "Tip Amount: Rs. " + tipAmount +
    "<br>Total Bill: Rs. " + totalBill +
    "<br>Each Person Pays: Rs. " + perPerson;
}