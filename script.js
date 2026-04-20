function addNumbers() {
    const a = parseFloat(document.getElementById("a").value) || 0;
    const b = parseFloat(document.getElementById("b").value) || 0;

    document.getElementById("result").innerText = "Result: " + (a + b);
}