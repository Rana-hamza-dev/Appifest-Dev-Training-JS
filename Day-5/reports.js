const tickets = require('./tickets');  // importing the dataset provided
console.log(tickets.length);

// function to validate tickets from their ids
function validatetickets(tickets) {
    const issues = [];
    for (const ticket of tickets) {
        if(!ticket.id){
            issues.push({
                id: ticket.id,
                issue: 'Missing id'
            });
        }
            }
            return issues;
        }
        // called the function of validate tickets via id
const validation_tickets = validatetickets(tickets);
console.log(validation_tickets);

// function to count tickets by category
function countByCategory(tickets) {
    // Initialize an empty object to hold category counts
    const categoryCounts = {};
// Iterate through each ticket in the tickets array
    for (const ticket of tickets) {
        const category = ticket.category?.trim().toLowerCase() || "uncategorized";

        if (categoryCounts[category]) {
            categoryCounts[category]++;
        } else {
            categoryCounts[category] = 1;
        }
    }

    return categoryCounts;
}
// Call the function to count tickets by category and log the result
const categories = countByCategory(tickets);

console.log("Tickets by category:", categories);

// function to count tickets by status
function countByStatus(tickets) {
    const statusCounts = {};

    for (const ticket of tickets) {
        const status = ticket.status?.trim().toLowerCase() || "unknown";

        if (statusCounts[status]) {
            statusCounts[status]++;
        } else {
            statusCounts[status] = 1;
        }
    }

    return statusCounts;
}
// Call the function to count tickets by status and log the result
const statuses = countByStatus(tickets);

console.log("Tickets by status:", statuses);



function calculateAverageResolutionTime(tickets) {
    // to store the hours of resolution time for each ticket
    let totalHours = 0;
    //numbers of tickets that are valid
    let validTickets = 0;
    // empty array to store issues found during all the validation checks
    const issues = [];
    // current date to compare with resolvedAt dates
    const reportDate = new Date();

    for (const ticket of tickets) {
    const status = ticket.status?.trim().toLowerCase();
// Only consider tickets that are resolved
    if (status !== "resolved") {
        continue;
    }
// Validation checks for resolved tickets
// Check if createdAt and resolvedAt are present
    if (!ticket.createdAt || !ticket.resolvedAt) {
    issues.push({
        id: ticket.id,
        reason: "Missing creation or resolution date"
    });

    continue;
}
// Check if createdAt and resolvedAt are valid dates
const createdAt = new Date(ticket.createdAt);
const resolvedAt = new Date(ticket.resolvedAt);

if (Number.isNaN(createdAt.getTime()) ||
    Number.isNaN(resolvedAt.getTime())) {

    issues.push({
        id: ticket.id,
        reason: "Invalid date format"
    });

    continue;
}
// Check if resolvedAt is earlier than or equal to createdAt
if (resolvedAt <= createdAt) {
    issues.push({
        id: ticket.id,
        reason: "Resolution date is earlier than or equal to creation date"
    });

    continue;
}
// resolution date should not be in the future compared to the report date
if (resolvedAt > reportDate) {
    issues.push({
        id: ticket.id,
        reason: "Resolution date is in the future"
    });

    continue;
}
// Calculate the difference in hours between resolvedAt and createdAt
const difference = resolvedAt.getTime() - createdAt.getTime();

const hours = difference / (1000 * 60 * 60);

totalHours += hours;
// increment in tickets that passed all the validation checks
validTickets++;
}
const averageHours = validTickets > 0
    ? totalHours / validTickets
    : 0;

return {
    averageHours,
    validTickets,
    issues
};
}
// Call the function to calculate average resolution time and log the result
const resolutionReport = calculateAverageResolutionTime(tickets);

console.log("Average resolution time:", resolutionReport.averageHours);
console.log("Valid resolved tickets:", resolutionReport.validTickets);
console.log("Resolution issues:", resolutionReport.issues);

// calculating agent performance based on resolved tickets
function findTopAgent(tickets) {
    const agentCounts = {};
// only status of resolved tickets will be considered for calculating the performance of agents
    for (const ticket of tickets) {
        const status = ticket.status?.trim().toLowerCase();

        if (status !== "resolved") {
            continue;
        }
// Check if agent is present and not empty
        const agent = ticket.agent?.trim();
// If agent is missing or empty, skip this ticket
        if (!agent) {
            continue;
        }
// Increment the count for the agent
        if (agentCounts[agent]) {
            agentCounts[agent]++;
        } else {
            agentCounts[agent] = 1;
        }
    }
// Find the agent(s) with the maximum resolved tickets
    let maxCount = 0;
    let topAgents = [];

    for (const [agent, count] of Object.entries(agentCounts)) {
        if (count > maxCount) {
            maxCount = count;
            topAgents = [agent];
        } else if (count === maxCount) {
            topAgents.push(agent);
        }
    }

    return { agents: topAgents, resolvedCount: maxCount };
}

// Call the function to find the top agent and log the result
const topAgentReport = findTopAgent(tickets);
console.log("Top agent(s):", topAgentReport.agents);

// function to find overdue tickets
function findOverdueTickets(tickets, now = new Date()) {
    // Define the number of milliseconds in a day
    const DAY_MS = 24 * 60 * 60 * 1000;
    // Arrays to hold overdue tickets and skipped tickets due to validation issues
    const overdue = [];
    const skipped = [];
// Iterate through each ticket to check for overdue status
    for (const ticket of tickets) {
        const status = ticket.status?.trim().toLowerCase();
// Only consider tickets that are open or in-progress
        if (status !== "open" && status !== "in-progress") {
            continue;
        }
// Validate the createdAt date
        const created = typeof ticket.createdAt === "string"
            ? Date.parse(ticket.createdAt)
            : NaN;
// If createdAt is missing or invalid, add to skipped and continue
        if (Number.isNaN(created)) {
            skipped.push({ id: ticket.id, reason: "missing or invalid createdAt" });
            continue;
        }
// Check if the ticket is overdue (created more than 7 days ago)
        if (now.getTime() - created > 7 * DAY_MS) {
            overdue.push(ticket);
        }
    }

    return { overdue, skipped };
}
// Call the function to find overdue tickets and log the result
const overdueReport = findOverdueTickets(tickets);
console.log("Overdue tickets:", overdueReport.overdue);
console.log("Skipped tickets due to validation issues:", overdueReport.skipped);

