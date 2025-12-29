const cors = require("cors");
const express = require("express");
const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3000;

const todos = [];
let counter = 0;
app.get("/todos", (req, res) => {
  res.json(todos);
});
app.post("/todos", (req, res) => {
  const newTodo = {
    id: counter,
    text: req.body.text,
  };
  todos.push(newTodo);
  counter++;
  res.json(newTodo);
});

app.delete("/todos/:id", (req, res) => {
  const todoId = parseInt(req.params.id);

  const index = todos.findIndex((todo) => todo.id === todoId);

  if (index === -1) {
    return res.status(404).json({ message: "Todo not found" });
  }

  const deletedTodo = todos.splice(index, 1);
  res.json(true);
});
// UPDATE todo by id
app.put("/todos/:id", (req, res) => {
  const todoId = parseInt(req.params.id);
  const newText = req.body.text;

  const todo = todos.find((t) => t.id === todoId);

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  todo.text = newText;
  res.json(todo);
});

app.listen(3000, () => {
  console.log("Todo backend running on http://localhost:3000");
});
