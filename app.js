const express = require('express');
const app = express();
app.set('trust proxy', true);
app.use(express.static('public'));
const port = 3000;

app.get('/', (req, res) => {
  console.log(`loggg from localhost`);
  res.send('Hello, World! This is my first server.!!!!!');
});

app.get('/about', (req, res) => {
  console.log(`loggg from localhost/about`);
  res.send('This is the about page. I built this server myself!');
});
 
app.get('/contact', (req, res) => {
  console.log(`loggg from localhost/contact`);
  res.send('Contact me at: hello@mysite.com');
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
