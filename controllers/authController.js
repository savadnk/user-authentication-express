let fs = require('fs');
let bcrypt = require('bcryptjs');
let jwt = require('jsonwebtoken');
let path = './models/users.json';

function readUsers() {
    return JSON.parse(fs.readFileSync(path))
}

function writeUsers(data) {
    fs.writeFileSync(path, JSON.stringify(data, null, 2))
}

exports.registerUser = (req, res) => {
    let { name, email, password } = req.body;
    let users = readUsers();
    let existuser = users.find(x => x.email === email)

    if (existuser) {
        res.status(401).json({ message: 'Email already exist' })
        return;
    }

    let hashed = bcrypt.hashSync(password, 10);
    let newUser = {
        id: Date.now().toString(),
        name,
        email,
        password: hashed
    }

    users.push(newUser);
    writeUsers(users)
    res.json({ message: 'User registered successfully' })
}

exports.loginUser = (req, res) => {
    let { email, password } = req.body;
    let users = readUsers();
    let user = users.find(x => x.email === email)

    if (!user) {
        res.status(401).json({ message: 'invalid email or password' })
        return;
    }

    let isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    let token = jwt.sign( {id: user.id,}, process.env.JWT_SECRET, { expiresIn: '1h' } )
    res.json({ token })
}

exports.getProfile = (req, res) => {
    let users = readUsers();
    let user = users.find(x => x.id === req.user.id)

    if (!user) {
        return res.status(404).json({ message: 'User not found' })
    }

    res.json({
        id: user.id,
        name: user.name,
        email: user.email
    })
}