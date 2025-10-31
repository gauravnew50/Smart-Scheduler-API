/**
 * Smart Scheduler module for optimizing task order based on dependencies, effort, and due dates
 */

/**
 * Topologically sorts tasks based on dependencies and optimizes for due dates and effort
 * @param {Array} tasks - Array of task objects with title, estimatedHours, dueDate, and dependencies
 * @returns {Array} - Array of task titles in recommended execution order
 */
function getOptimalSchedule(tasks) {
    // Create a graph representation of tasks and their dependencies
    const graph = {};
    const inDegree = {};
    const taskMap = {};
    
    // Initialize graph and task map
    tasks.forEach(task => {
        graph[task.title] = [];
        inDegree[task.title] = 0;
        taskMap[task.title] = task;
    });
    
    // Build the dependency graph
    tasks.forEach(task => {
        task.dependencies.forEach(dependency => {
            if (graph[dependency]) {
                graph[dependency].push(task.title);
                inDegree[task.title] = (inDegree[task.title] || 0) + 1;
            }
        });
    });
    
    // Find all tasks with no dependencies (inDegree = 0)
    const queue = [];
    Object.keys(inDegree).forEach(task => {
        if (inDegree[task] === 0) {
            queue.push(task);
        }
    });
    
    // Sort initial tasks by due date and estimated hours
    queue.sort((a, b) => {
        const dateA = new Date(taskMap[a].dueDate);
        const dateB = new Date(taskMap[b].dueDate);
        
        // First sort by due date
        if (dateA < dateB) return -1;
        if (dateA > dateB) return 1;
        
        // If due dates are the same, sort by estimated hours (shorter tasks first)
        return taskMap[a].estimatedHours - taskMap[b].estimatedHours;
    });
    
    // Perform topological sort with priority
    const result = [];
    while (queue.length > 0) {
        const current = queue.shift();
        result.push(current);
        
        // Process neighbors (dependent tasks)
        const nextTasks = [];
        graph[current].forEach(neighbor => {
            inDegree[neighbor]--;
            if (inDegree[neighbor] === 0) {
                nextTasks.push(neighbor);
            }
        });
        
        // Sort next tasks by due date and estimated hours
        nextTasks.sort((a, b) => {
            const dateA = new Date(taskMap[a].dueDate);
            const dateB = new Date(taskMap[b].dueDate);
            
            // First sort by due date
            if (dateA < dateB) return -1;
            if (dateA > dateB) return 1;
            
            // If due dates are the same, sort by estimated hours (shorter tasks first)
            return taskMap[a].estimatedHours - taskMap[b].estimatedHours;
        });
        
        // Add sorted next tasks to the queue
        queue.unshift(...nextTasks);
    }
    
    // Check for cycles in the graph (if result length doesn't match tasks length)
    if (result.length !== tasks.length) {
        throw new Error('Circular dependency detected in tasks');
    }
    
    return result;
}

module.exports = {
    getOptimalSchedule
};