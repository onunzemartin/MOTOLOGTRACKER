const Rider = require('../models/Rider');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// @desc    Register a new rider
// @route   POST /api/auth/register
// @access  Public
const registerRider = async (req, res) => {
  const {
    fullName,
    email,
    password,
    phoneNumber,
    paymentDuration,
    totalAmount,
    paymentMode,
  } = req.body;

  try {
    let rider = await Rider.findOne({ email });

    if (rider) {
      return res.status(400).json({ message: 'Rider already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const installmentAmount = totalAmount / Number(paymentDuration.split(' ')[0]);

    rider = new Rider({
      fullName,
      email,
      password: hashedPassword,
      phoneNumber,
      paymentDuration,
      totalAmount,
      paymentMode,
      installmentAmount,
    });

    await rider.save();

    const payload = {
      rider: {
        id: rider.id,
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '5d' },
      (err, token) => {
        if (err) throw err;
        res.json({ token });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @desc    Authenticate rider & get token
// @route   POST /api/auth/login
// @access  Public
const authRider = async (req, res) => {
  const { email, password } = req.body;

  try {
    let rider = await Rider.findOne({ email });

    if (!rider) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, rider.password);

    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const payload = {
      rider: {
        id: rider.id,
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '5d' },
      (err, token) => {
        if (err) throw err;
        res.json({ token });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

module.exports = {
  registerRider,
  authRider,
};
