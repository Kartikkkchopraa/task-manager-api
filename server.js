
const express = require("express");

const app = express();

app.use(express.json());

let tasks = [];

// Get all tasks
app.get("/tasks", (req, res) => {
    const { search, completed } = req.query;

    let result = tasks;

    if (search) {
        result = result.filter(task =>
            task.title.includes(search)
        );
    }

    if (completed !== undefined) {
        result = result.filter(task =>
            task.completed === (completed === "true")
        );
    }

    res.json(result);
});

// Add a task
app.post("/tasks", (req, res) => {
    const task = {
        id: Date.now(),
        title: req.body.title,
        completed: false
    };

    tasks.push(task);

    res.status(201).json(task);
});

// Update task status
app.patch("/tasks/:id", (req, res) => {
    const task = tasks.find(
        t => t.id === Number(req.params.id)
    );

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    task.completed = req.body.completed;

    res.json(task);
});

// Delete a task
app.delete("/tasks/:id", (req, res) => {
    tasks = tasks.filter(
        t => t.id !== Number(req.params.id)
    );

    res.json({ message: "Task deleted" });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
