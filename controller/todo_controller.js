import Todo from "../models/todo.js";

export const createTodo = async (req, res) => {
  const todo = await Todo.create({
    title: req.body.title,
  });
  res.status(201).json({ message: "Todo created successfully" }, todo);
};

export const allData = async (req, res) => {
  const datas = await Todo.find({});
  res.status(200).json({ message: "all datas are fetched", datas });
};

export const specificData = async (req, res) => {
  const id = req.params.id;

  const data = await Todo.findById(id);
  res.status(200).json({ message: "specific data fetched", data });
};
