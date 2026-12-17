# Task Tracker CLI

A simple command-line task tracker built with **Node.js**. It allows users to manage their tasks directly from the terminal, with data persisted in a local JSON file.

This project is part of the [roadmap.sh Task Tracker CLI challenge](https://roadmap.sh/projects/task-tracker).

## Features

- Add new tasks.
- List all tasks.
- Filter tasks by status.
- Update task descriptions.
- Delete tasks.
- Mark tasks as `in-progress` or `done`.
- Automatically assign unique IDs to tasks.
- Track task creation and last update timestamps.
- Persist tasks locally using JSON.

## Requirements

- [Node.js](https://nodejs.org/) (v18 or later recommended).

No external dependencies are required.

## Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/task-tracker.git
```

Navigate to the project directory:

```bash
cd task-tracker
```

## Usage

Run commands using:

```bash
node index.js <command> [arguments]
```

### Add a task

```bash
node index.js add "Buy groceries"
```

### List tasks

List all tasks:

```bash
node index.js list
```

Filter tasks by status:

```bash
node index.js list todo
node index.js list in-progress
node index.js list done
```

### Update a task

```bash
node index.js update 1 "Buy groceries and cook dinner"
```

### Delete a task

```bash
node index.js delete 1
```

### Update task status

Mark a task as in progress:

```bash
node index.js mark-in-progress 1
```

Mark a task as completed:

```bash
node index.js mark-done 1
```

## Data Storage

Tasks are stored in a local `tasks.json` file in JSON format.

Each task contains the following properties:

| Property | Description |
|---|---|
| `id` | Unique task identifier |
| `description` | Task description |
| `status` | Task status (`todo`, `in-progress`, or `done`) |
| `createdAt` | Task creation timestamp |
| `updatedAt` | Last modification timestamp |

Example:

```json
[
  {
    "id": 1,
    "description": "Buy groceries",
    "status": "todo",
    "createdAt": "2026-12-18T10:00:00.000Z",
    "updatedAt": "2026-12-18T10:00:00.000Z"
  }
]
```

## Technologies

- JavaScript (ES Modules)
- Node.js
- Node.js File System API
- JSON

## Project Structure

```text
task-tracker/
├── index.js
├── storage.js
├── models/
│   └── task.js
└── tasks.json
```

## License

This project is open-source and available under the [MIT License](LICENSE), if an MIT license is added to the repository.
