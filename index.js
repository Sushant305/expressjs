const express = require("express");
const {todo} = require("./Data/todo.json")

const todoRouter = require("./routes/todo")

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Home Page :-)",
  });
});

app.use("/todo",todoRouter)


app.listen(PORT, () => {
  console.log(`Your server is up and running http://localhost:${PORT}`);
});