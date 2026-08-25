const express = require("express");
const { todo } = require("../Data/todo.json");
const router = express.Router();

/*
 * method = GET
 * description = get the information of all the todolist
 * route = /users
 * access = public
 * parameters = none
 */
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    data: todo,
  });
});

/*
 * method = GET
 * description = get the task by using the id
 * route = /todo/:id
 * access = public
 * parameters = id
 */
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const task = todo.find((elem) => elem.id === Number(id));
  if (!task) {
    return res.status(404).json({
      success: false,
      message: `task is not found`,
    });
  }
  res.status(200).json({
    success: true,
    data: task,
  });
});

/*
 * method = POST
 * description = add the new task in the todolist
 * route = /todo
 * access = public
 * parameters = none
 */
router.post("/", (req, res) => {
  const { id, task, complete } = req.body;

  if (!id || !task || !complete === undefined) {
    return res.status(404).json({
      success: false,
      message: `plz provide all the required fields`,
    });
  }

  const Task = todo.find((elem) => elem.id === Number(id));
  if (Task) {
    return res.status(404).json({
      success: false,
      message: `This task is already exist ${id}`,
    });
  }

  const newTask = { id, task, complete };
  todo.push(newTask);

  return res.status(201).json({
    success: true,
    message: `Task added successfully`,
    data: todo,
  });
});

/*
 * method = PUT
 * description = update the task in the todo list
 * route = /todo/:id
 * access = public
 * parameters = id
 */
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const data = req.body;

  const task = todo.find((elem) => elem.id === Number(id));
  if (!task) {
    return res.status(404).json({
      success: false,
      message: `task is not found`,
    });
  }

  const updateTask = todo.map((elem) => {
    if (elem.id === Number(id)) {
      return { ...elem, ...data };
    } else {
      return elem;
    }
  });
  return res.status(201).json({
    success: true,
    message: `Task updated successfully`,
    data: updateTask,
  });
});

/*
 * method = DELETE
 * description = Delete the task in the todo list
 * route = /todo/:id
 * access = public
 * parameters = id
 */
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const task = todo.find((elem) => elem.id === Number(id));
  if (!task) {
    return res.status(404).json({
      success: false,
      message: `task is not found`,
    });
  }

  const index = todo.findIndex((elem) => elem.id === Number(id));
  todo.splice(index, 1);

  return res.status(201).json({
    success: true,
    message: `Task updated successfully`,
    data: todo,
  });
});

module.exports = router;
