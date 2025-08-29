const express = require('express');
const dotenv = require("dotenv");
const app = express();
const { db_connection } = require("./Db_config/db_config.js");
const productRoute = require("./routes/product.route.js");
dotenv.config();
const PORT = process.env.PORT
db_connection()

app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.get("/", (req, res) => {
    res.send("this is my first express app !!")
})

app.use("/api/products", productRoute)


app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

