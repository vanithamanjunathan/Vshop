function findRoute() {
  // Get user input
  let source = document.getElementById("source").value;
  let destination = document.getElementById("destination").value;

  // Check empty input
  if (source === "" || destination === "") {
    document.getElementById("result").innerText =
      "Please enter both Source and Destination";
    return;
  }

  // Send request to backend
  fetch("http://127.0.0.1:5000/route", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      source: source,
      destination: destination,
    }),
  })
    // Convert response to JSON
    .then((response) => response.json())

    // Display result
    .then((data) => {
      document.getElementById("result").innerText =
        data.route + " | Time: " + data.time + " | " + data.signal;
    })

    // Error handling
    .catch((error) => {
      document.getElementById("result").innerText =
        "Error connecting to server";
      console.error(error);
    });
}
