const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const scheduler = require('./scheduler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// API endpoint for scheduling
app.post('/api/v1/projects/:projectId/schedule', (req, res) => {
    try {
        const { tasks } = req.body;
        
        // Validate input
        if (!tasks || !Array.isArray(tasks)) {
            return res.status(400).json({ error: 'Invalid input: tasks must be an array' });
        }
        
        // Check if all tasks have required fields
        for (const task of tasks) {
            if (!task.title || typeof task.estimatedHours !== 'number' || !task.dueDate || !Array.isArray(task.dependencies)) {
                return res.status(400).json({ 
                    error: 'Invalid task format. Each task must have title, estimatedHours, dueDate, and dependencies array' 
                });
            }
        }
        
        // Get the recommended order
        const recommendedOrder = scheduler.getOptimalSchedule(tasks);
        
        // Return the result
        res.json({ recommendedOrder });
    } catch (error) {
        console.error('Error in scheduling endpoint:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});