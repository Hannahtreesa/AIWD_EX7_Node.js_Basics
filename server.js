const http = require("http");

const server = http.createServer((req, res) => {
  // 1. Set your name here
  const name = "Hannah"; // replace with your name
  
  // 2. Capture the current date and time
  const currentTime = new Date();

  // 3. Set the response header (HTTP 200 OK and HTML content)
  res.writeHead(200, { "Content-Type": "text/html" });

  // 4. Send the HTML body
  // Note: We use backticks (`) for template literals to inject variables
  res.write(`<h2>Hello from ${name}'s Node.js Server</h2>`);
  res.write(`<p>Current Date and Time: ${currentTime}</p>`);

  // 5. Signal that the response is finished
  res.end();
});

// 6. Start the server on port 3000
server.listen(3000, "0.0.0.0", () => {
  console.log("Server running at http://localhost:3000");
});
