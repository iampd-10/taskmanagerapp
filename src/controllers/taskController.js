import taskSchema from "../models/taskSchema.js";

export const createTask = async (req, res) => {
  try {
    const { userId, task, status, dueDate, description } = req.body;
    const checkExistingTask = await taskSchema.findOne({ userId, task });
    if (checkExistingTask) {
      return res
        .status(400)
        .json({ message: "Task already exists for this user" });
    }
    const newTask = new taskSchema({
      userId,
      task,
      status,
      dueDate,
      description,
    });
    await newTask.save();
    console.log(`✅ Task created: ${newTask.task} for user ${newTask.userId}`);
    res
      .status(201)
      .json({ message: "Task created successfully", task: newTask });
  } catch (error) {
    console.log(`❌Error while creating task: ${error.message}`);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getAllTasks = async (req, res) => {
  try {
    const userId = req.userId;
    const tasks = await taskSchema.find({ userId });
    res.status(200).json({ tasks });
  } catch (error) {
    console.log(`❌Error while fetching tasks: ${error.message}`);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateEverything = async (req, res) => {
  try {
    const { id } = req.params;
    const { task, status, dueDate, description } = req.body;
    const updatedTask = await taskSchema.findByIdAndUpdate(
      id,
      { task, status, dueDate, description },
      { new: true, runValidators: true }
    );
    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }
    console.log(
      `✅ Task updated: ${updatedTask.task} (ID: ${updatedTask._id})`
    );
    res
      .status(200)
      .json({ message: "Task updated successfully", task: updatedTask });
  } catch (error) {
    console.log(`❌ Error while updating task: ${error.message}`);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateSomething = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const updatedTask = await taskSchema.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }
    console.log(
      `✅ Task partially updated: ${updatedTask.task} (ID: ${updatedTask._id})`
    );
    res
      .status(200)
      .json({ message: "Task partially updated", task: updatedTask });
  } catch (error) {
    console.log(`❌ Error while updating task: ${error.message}`);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteById = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTask = await taskSchema.findByIdAndDelete(id);
    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }
    console.log(
      `✅ Task deleted: ${deletedTask.task} (ID: ${deletedTask._id})`
    );
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    console.log(`❌ Error while deleting task: ${error.message}`);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await taskSchema.findById(id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    console.log(`✅ Task fetched: ${task.task} (ID: ${task._id})`);
    res.status(200).json({ task });
  } catch (error) {
    console.log(`❌ Error while fetching task: ${error.message}`);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getByName = async (req, res) => {
  try {
    const { name } = req.params;
    const tasks = await taskSchema.find({ task: new RegExp(name, "i") });
    if (!tasks || tasks.length === 0) {
      return res.status(404).json({ message: "No tasks found with that name" });
    }
    console.log(`✅ Tasks fetched with name matching: ${name}`);
    res.status(200).json({ tasks });
  } catch (error) {
    console.log(`❌ Error while fetching tasks by name: ${error.message}`);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
