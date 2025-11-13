const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Proximamente el sitio de PlacaVision  ✅");
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Servidor corriendo en puerto ${port}`);
});
