const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Set EJS as template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files (CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Custom middleware to check working hours
const checkWorkingHours = (req, res, next) => {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const hour = now.getHours(); // 0-23

    // Check if it's a weekday (Monday to Friday)
    const isWeekday = day >= 1 && day <= 5;
    
    // Check if it's during working hours (9 to 17)
    const isWorkingHours = hour >= 9 && hour < 17;

    if (isWeekday && isWorkingHours) {
        // Allow access during working hours
        next();
    } else {
        // Deny access outside working hours
        res.status(403).render('closed', {
            day: now.toLocaleDateString('en-US', { weekday: 'long' }),
            time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        });
    }
};

// Apply middleware to all routes
app.use(checkWorkingHours);

// Routes
app.get('/', (req, res) => {
    res.render('home', { currentPage: 'home' });
});

app.get('/services', (req, res) => {
    res.render('services', { currentPage: 'services' });
});

app.get('/contact', (req, res) => {
    res.render('contact', { currentPage: 'contact' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Note: This website is only available Monday-Friday, 9:00-17:00`);
});
