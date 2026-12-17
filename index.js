import { loadTasks, saveTasks } from './storage.js';
import { Task } from './models/task.js';

const USAGE = 'Usage: task-cli <command> [args]';
const STATUSES = ['todo', 'in-progress', 'done']

let action;
let task;


if (process.argv.length > 2) {
    action = process.argv.at(2);
}
if (process.argv.length > 3) {
    task = process.argv.slice(3);
}

switch (action?.toLowerCase()) {
    case 'add': {
        const desc = task?.[0]?.trim();
        if (!desc) {
            console.error('Error: description is required, e.g. add "Buy milk"');
            process.exitCode = 1;
            break;
        }
        const tasks = await loadTasks();
        const id = Math.max(0, ...tasks.map(t => t.id)) + 1;
        await saveTasks([...tasks, new Task({ id, description: desc })]);
        console.log(`Task added successfully (ID: ${id})`);
        break;
    }
    case 'list': {
        const status = task?.[0]?.trim();
        let tasks = await loadTasks();
        if (status) {
            if (STATUSES.includes(status)) {
                tasks = tasks.filter((t) => t.status === status);
            } else {
                console.error(`Unknown status "${status}". Use: ${STATUSES.join(', ')}`);
                process.exitCode = 1;
                break;
            }
        }
        console.log(tasks);
        break;
    }
    case 'update': {
        let id = Number(task?.[0]?.trim());
        const newDescription = task?.[1]?.trim();
        if (Number.isInteger(id) && id > 0) {
            id = Number(id);
        } else {
            console.error(`Task id is not a number`);
            process.exitCode = 1;
            break;
        }
        if (!newDescription) {
            console.error('Error: description is required, e.g. update {id} "Buy milk"');
            process.exitCode = 1;
            break;
        }
        const tasks = await loadTasks();
        const found = tasks.find((t) => t.id === id);
        if (!found) {
            console.error(`Task ${id} not found`);
            process.exitCode = 1;
            break;
        }
        found.description = newDescription;
        found.updatedAt = new Date().toISOString();
        await saveTasks(tasks);
        break;
    }
    case 'delete': {
        let id = Number(task?.[0]?.trim());
        if (!Number.isInteger(id) || id <= 0) {
            console.error(`Task id is not a number`);
            process.exitCode = 1;
            break;
        }
        const tasks = await loadTasks();
        const found = tasks.find((task) => task.id === id);
        if (!found) {
            console.error(`There is no task with this id!`);
            process.exitCode = 1;
            break;
        }
        const updatedTasks = tasks.filter((t) => t.id !== id);
        await saveTasks(updatedTasks);
        break;
    }
    case 'mark-in-progress':
    case 'mark-done': {
        let status = action;
        let id = Number(task?.[0]?.trim());
        if (!Number.isInteger(id) || id <= 0) {
            console.error(`Task id is not a number`);
            process.exitCode = 1;
            break;
        }
        if (status == 'mark-in-progress') {
            status = 'in-progress';
        } else if (status == 'mark-done') {
            status = 'done';
        } 
        const tasks = await loadTasks();
        const found = tasks.find((task) => task.id === id);
        if (!found) {
            console.error(`There is no task with this id!`);
            process.exitCode = 1;
            break;
        }
        found.status = status;
        found.updatedAt = new Date().toISOString();
        await saveTasks(tasks);
        break;
    }
    default:
        console.log(USAGE);
        process.exitCode = 1;
}

