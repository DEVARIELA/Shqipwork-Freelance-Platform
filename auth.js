const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const { findUserByEmail, createUser } = require('../db/demoDB');

// Register
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Plotëso të gjitha fushat!' });
  }

  try {
    const existingUser = findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: 'Email tashmë ekziston!' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = createUser({ name, email, password: hashedPassword });
    res.status(201).json({ message: 'Regjistrimi u krye me sukses!', user: newUser });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Gabim tek serveri' });
  }
});

module.exports = router;
