function startMath() {
  var choice = prompt(
    "Choose your Math Magic activity:\n" +
    "1) Forward Counting\n" +
    "2) Backward Counting\n" +
    "3) Multiplication Table\n" +
    "4) Even Numbers\n" +
    "5) Odd Numbers"
  );

  if (choice == null) return;
  choice = choice.trim().toLowerCase();

  var box = document.getElementById("output");
  box.className = "card";

  // Helper: agar "34 to 50" likha ho to start=34 aur end=50 nikal lega
  function getRange() {
    var input = prompt("Enter range (example: 1 to 50):", "1 to 50");
    if (input == null) return null;
    var parts = input.split("to");
    var start = Number(parts[0].trim());
    var end = parts.length > 1 ? Number(parts[1].trim()) : 50;
    return [start, end];
  }

  if (choice == "1" || choice.includes("forward")) {
    var r = getRange();
    if (!r) return;
    box.innerHTML = "<h3>Forward Counting</h3>";
    for (var i = r[0]; i <= r[1]; i++) {
      box.innerHTML += i + " ";
    }
  } else if (choice == "2" || choice.includes("backward")) {
    var r = getRange();
    if (!r) return;
    box.innerHTML = "<h3>Backward Counting</h3>";
    for (var i = r[1]; i >= r[0]; i--) {
      box.innerHTML += i + " ";
    }
  } else if (choice == "3" || choice.includes("table") || choice.includes("multiplication")) {
    var num = Number(prompt("Table number (1 to 50):", "5"));
    box.innerHTML = "<h3>Table of " + num + "</h3>";
    for (var i = 1; i <= 10; i++) {
      box.innerHTML += num + " x " + i + " = " + (num * i) + "<br>";
    }
  } else if (choice == "4" || choice.includes("even")) {
    var r = getRange();
    if (!r) return;
    box.innerHTML = "<h3>Even Numbers</h3>";
    for (var i = r[0]; i <= r[1]; i++) {
      if (i % 2 == 0) box.innerHTML += i + " ";
    }
  } else if (choice == "5" || choice.includes("odd")) {
    var r = getRange();
    if (!r) return;
    box.innerHTML = "<h3>Odd Numbers</h3>";
    for (var i = r[0]; i <= r[1]; i++) {
      if (i % 2 != 0) box.innerHTML += i + " ";
    }
  } else {
    box.innerHTML = "Please enter 1 to 5";
  }
}

startMath();