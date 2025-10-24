require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
// const Project = require('./models/Project');
// const Message = require('./models/Message');
const path = require('path');
//app.use(express.static('public'));

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Routes
app.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

// app.get('/projects', async (req, res) => {
//   const projects = await Project.find();
//   res.render('projects', { title: 'Projects', projects });
// });

// app.get('/contact', (req, res) => {
//   res.render('contact', { title: 'Contact' });
// });

// app.post('/contact', async (req, res) => {
//   const { name, email, message } = req.body;
//   const newMessage = new Message({ name, email, message });
//   await newMessage.save();

//   // Send email notification
//   const transporter = nodemailer.createTransport({
//     service: 'gmail',
//     auth: {
//       user: process.env.EMAIL_USER,
//       pass: process.env.EMAIL_PASS
//     }
//   });

//   await transporter.sendMail({
//     from: email,
//     to: process.env.EMAIL_USER,
//     subject: `Portfolio Contact Form - ${name}`,
//     text: message
//   });

//   res.render('contact', { title: 'Contact', success: true });
// });

// app.get('/resume', async (req, res) => {
//   console.log('Resume downloaded!');
//   res.download(path.join(__dirname, 'public', 'JaydenGreenResume.pdf'));
// });

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
