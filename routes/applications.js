const express = require('express');
const router = express.Router();
const db = require('../db/database');

// Get all applications
router.get('/', (req, res) => {
    try {
        const apps = db.getAll();
        // Sort by date_applied desc
        apps.sort((a, b) => new Date(b.date_applied) - new Date(a.date_applied));
        res.json(apps);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Add new application
router.post('/', (req, res) => {
    const { date_applied, company, role_title, platform, job_link, status, followup_date, notes } = req.body;
    
    if (!company || !role_title) {
        return res.status(400).json({ error: 'Company and Role Title are required' });
    }

    try {
        const newApp = db.add({ date_applied, company, role_title, platform, job_link, status, followup_date, notes });
        res.status(201).json(newApp);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update application
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { date_applied, company, role_title, platform, job_link, status, followup_date, notes } = req.body;

    try {
        const success = db.update(id, { date_applied, company, role_title, platform, job_link, status, followup_date, notes });
        if (success) {
            res.json({ message: 'Updated successfully' });
        } else {
            res.status(404).json({ error: 'Application not found' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete application
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    try {
        db.delete(id);
        res.json({ message: 'Deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
