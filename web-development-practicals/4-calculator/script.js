function calculate(op) {
  const x = document.getElementById("a").value;
  const y = document.getElementById("b").value;
  const out = document.getElementById("result");
  if (x === "" || y === "") { out.textContent = "Please enter both numbers"; return; }
  const a = Number(x), b = Number(y);
  if (op === "/" && b === 0) { out.textContent = "Cannot divide by zero"; return; }
  const results = { "+": a + b, "-": a - b, "*": a * b, "/": a / b };
  out.textContent = "Result: " + results[op];
}
