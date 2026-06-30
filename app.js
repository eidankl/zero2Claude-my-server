const express = require('express');
const app = express();
app.set('trust proxy', true);
app.use(express.static('public'));
require('dotenv').config();

const port = process.env.PORT || 3000;
console.log("Running from:", process.platform);

app.get('/', (req, res) => {
  console.log(`loggg from localhost`);
  res.send('Hello, World! This is my first server.!!!!!');
});

app.get('/about', (req, res) => {
  console.log(`loggg from localhost/about`);
  res.send(`<!DOCTYPE html>
<html>
<head>
  <title>About</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <nav>
    <a href="/">Home</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
    <button class="toggle" onclick="toggleDark()">Dark Mode</button>
  </nav>
  <main>
    <h1>About</h1>
    <p>I built this server myself using Node.js and Express!</p>
  </main>
  <script src="/components.js"></script>
  <script>
    const btn = document.querySelector('.toggle');
    if (localStorage.getItem('dark') === 'true') {
      document.body.classList.add('dark');
      btn.textContent = 'Light Mode';
    }
    function toggleDark() {
      const isDark = document.body.classList.toggle('dark');
      localStorage.setItem('dark', isDark);
      btn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    }
  </script>
</body>
</html>`);
});

app.get('/contact', (req, res) => {
  console.log(`loggg from localhost/contact`);
  res.send(`<!DOCTYPE html>
<html>
<head>
  <title>Contact</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <nav>
    <a href="/">Home</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
    <button class="toggle" onclick="toggleDark()">Dark Mode</button>
  </nav>
  <main>
    <h1>Contact</h1>
    <p>Contact me at: hello@mysite.com</p>
  </main>
  <script src="/components.js"></script>
  <script>
    const btn = document.querySelector('.toggle');
    if (localStorage.getItem('dark') === 'true') {
      document.body.classList.add('dark');
      btn.textContent = 'Light Mode';
    }
    function toggleDark() {
      const isDark = document.body.classList.toggle('dark');
      localStorage.setItem('dark', isDark);
      btn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    }
  </script>
</body>
</html>`);
});

app.get('/api/time', (req, res) => {
  console.log(`loggg from localhost/api/time`);
  res.json({
    time: new Date().toLocaleTimeString(),
    date: new Date().toLocaleDateString()
  });
});

app.get('/api/greeting',(req, res) =>{
  const name = req.query.name || 'World';
  console.log(`loggg from localhost/api/greeting with name= ` + name );
  res.json({ greeting: `Hello, ${name}!` });

});

app.listen(port,'0.0.0.0', () => {
  console.log(`Server running at http://localhost:${port}`);
});
