import { readFile, writeFile } from 'node:fs/promises';

export async function loadTasks() {
    try {
        const text = await readFile('./tasks.json', 'utf8');
        return JSON.parse(text);
    } catch (err) {
        if (err.code === 'ENOENT') return [];
        throw err;
    }
}

export async function saveTasks(tasks) {
    const input = JSON.stringify(tasks, null, 2)
    await writeFile('tasks.json', input);
}
