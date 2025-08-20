let express = require('express');
let path = require('path');
let app = express();
let dotenv = require('dotenv');
dotenv.config();
let chalk = require('chalk')


app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json())
app.use(express.urlencoded({ extended : true }));


// manual methode
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// api route
let authRoutes = require('./routes/auth')
app.use('/api/auth', authRoutes)

let port = process.env.PORT || 2025;
app.listen(port, () => {
  console.log(chalk.blue.bold(`Server running on port ${port}`));

})