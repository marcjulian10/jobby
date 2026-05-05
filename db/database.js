const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '../data');
const dbPath = path.join(dataDir, 'db.json');

if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify({ applications: [] }, null, 2));
}

const db = {
    read() {
        const data = fs.readFileSync(dbPath, 'utf8');
        return JSON.parse(data);
    },
    write(data) {
        fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
    },
    getAll() {
        return this.read().applications;
    },
    add(app) {
        const data = this.read();
        const newApp = {
            ...app,
            id: Date.now(),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        };
        data.applications.push(newApp);
        this.write(data);
        return newApp;
    },
    update(id, updates) {
        const data = this.read();
        const index = data.applications.findIndex(a => a.id == id);
        if (index !== -1) {
            data.applications[index] = {
                ...data.applications[index],
                ...updates,
                updated_at: new Date().toISOString()
            };
            this.write(data);
            return true;
        }
        return false;
    },
    delete(id) {
        const data = this.read();
        data.applications = data.applications.filter(a => a.id != id);
        this.write(data);
    }
};

module.exports = db;
