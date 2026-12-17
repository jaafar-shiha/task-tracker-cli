export class Task {
    constructor({ id, description }) {
        const now = new Date().toISOString();
        this.id = id;
        this.description = description;
        this.status = 'todo';
        this.createdAt = now;
        this.updatedAt = now;
    }
}
