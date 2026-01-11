const express = require('express');
const mongoose = require('mongoose')
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = 3000;
app.use(express.json());
// Serve static files (HTML, CSS, JS, images)
app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("Mongo error:", err));


app.use(express.static(
  path.join(__dirname, "..", "frontend", "public")
));

// Route to load index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'public', 'index.html'));

});

app.use('/api/contact', require('./routes/contactRoutes'));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
