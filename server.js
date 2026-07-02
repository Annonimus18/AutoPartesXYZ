const express = require("express");

require("dotenv").config();
require("./database/init");

const authRoutes = require("./routes/auth");

const app = express();

app.set("view engine", "ejs");
app.set("views", "./views");

const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static("public"));

app.use("/", authRoutes);

app.listen(PORT, () => {
    console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
});