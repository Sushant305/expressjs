const express = require("express");
const { todo } = require("../Data/todo.json");
const router = express.Router();

/*
 *=================
 * method : GET
 * description : get all the task from the todo
 * route : /todo
 * access : public
 *
 *
 * PARAMETERS : none
 *
 * REQUEST BODY : None
 *
 * Success Status Code :
 * status code = 200 OK
 *
 * ERROR RESPONSE :
 * NONE
 *
 * ===================
 */
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    data: todo,
  });
});

/*
 *=================
 * method : GET
 * description : get  the task by using the id 
 * route : /todo/:id
 * access : public
 *
 *
 * PARAMETERS : id
 *
 * REQUEST BODY : id
 *
 * Success Status Code :
 * status code = 200 OK
 *
 * ERROR RESPONSE :
 * Task not found
 *
 * ===================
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
 * ENDPOINT = /todo
 * access = public
 * 
 * PARAMETER = none
 * 
 * REQUEST BODY = 
 *  {
 *   "id": 1,
 *   "task": "Learn Express",
 *   "complete": false
 * }
 * 
 * REQUEST FIELDS = 
 * -id ,-task, Complete
 * 
 * Success Status Code :
 * status code = 201 created 
 * 
 * ERROR RESPONSE :
 * 404 bad response 
 * 409 conflict 
 * 
 * ID STRATEGY:
 * Each task must have a unique numeric ID.
 * The API checks existing tasks to prevent duplicate IDs.
 * 
 */
router.post("/", (req, res) => {
  const { id, task, complete } = req.body;

  if (!id || !task || complete === undefined) {
    return res.status(400).json({
      success: false,
      message: `plz provide all the required fields`,
    });
  }

  const Task = todo.find((elem) => elem.id === Number(id));
  if (Task) {
    return res.status(409).json({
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
 * ENDPOINT  = /todo/:id
 * access = public
 * 
 * 
 * PARAMETER = id
 * 
 * REQUEST BODY EXAMPLE = 
 * {
 *   "id":2
 *   "task": "Learn Express",
 *   "complete": true
 * }
 * 
 * Success Status Code :
 * status code = 200 created 
 * 
 * ERROR RESPONSE :
 * 404 bad response 
 * 
 * 
 * UPDATE STRATEGY :
 * map() is use to create an update array 
 * the matching task is update and other task 
 * remain unchanged 
 * 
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
  return res.status(200).json({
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
 * 
 * PARAMETER  = id (Numeric id of the task to delete )
 * 
 * REQUEST BODY:
 * NONE 
 * 
 * SUCCESS RESPONSE :
 * status code :200 Ok
 * 
 * ERROR RESPONSE :
 * 404 NOT FOUND - task is not found 
 * 
 * DELETE STARAEGY :
 * findIndex() finds the task position.
 * splice() removes the task from the array.
 * 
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

  return res.status(200).json({
    success: true,
    message: `Task deleted successfully`,
    data: todo,
  });
});

module.exports = router;
