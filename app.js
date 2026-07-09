const express = require("express");
const app = express();

// Setting EJS as the view engine
app.set("view engine", "ejs");

// Home route
app.get("/", (req, res) => {
  const fruits = ["Apple", "Banana", "Orange", "Mango"];

  res.render("fruits", { fruits });
});

// Start the server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});