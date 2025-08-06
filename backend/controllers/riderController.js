const Rider = require('../models/Rider');
const bcrypt = require('bcryptjs');

// @desc    Get all riders
// @route   GET /api/riders
// @access  Private/Admin
const getAllRiders = async (req, res) => {
  const riders = await Rider.find({});
  res.json(riders);
};

// @desc    Get rider by ID
// @route   GET /api/riders/:id
// @access  Private/Admin
const getRiderById = async (req, res) => {
  const rider = await Rider.findById(req.params.id);

  if (rider) {
    res.json(rider);
  } else {
    res.status(404).json({ message: 'Rider not found' });
  }
};

// @desc    Update rider
// @route   PUT /api/riders/:id
// @access  Private/Admin
const updateRider = async (req, res) => {
  const rider = await Rider.findById(req.params.id);

  if (rider) {
    rider.fullName = req.body.fullName || rider.fullName;
    rider.email = req.body.email || rider.email;
    rider.phoneNumber = req.body.phoneNumber || rider.phoneNumber;
    rider.paymentDuration = req.body.paymentDuration || rider.paymentDuration;
    rider.totalAmount = req.body.totalAmount || rider.totalAmount;
    rider.paymentMode = req.body.paymentMode || rider.paymentMode;
    rider.notes = req.body.notes || rider.notes;

    if (req.body.password) {
        const salt = await bcrypt.genSalt(10);
        rider.password = await bcrypt.hash(req.body.password, salt);
    }


    const updatedRider = await rider.save();
    res.json(updatedRider);
  } else {
    res.status(404).json({ message: 'Rider not found' });
  }
};

// @desc    Delete rider
// @route   DELETE /api/riders/:id
// @access  Private/Admin
const deleteRider = async (req, res) => {
  const rider = await Rider.findById(req.params.id);

  if (rider) {
    await rider.remove();
    res.json({ message: 'Rider removed' });
  } else {
    res.status(404).json({ message: 'Rider not found' });
  }
};

// @desc    Suspend rider
// @route   PUT /api/riders/:id/suspend
// @access  Private/Admin
const suspendRider = async (req, res) => {
  const rider = await Rider.findById(req.params.id);

  if (rider) {
    rider.status = 'suspended';
    const updatedRider = await rider.save();
    res.json(updatedRider);
  } else {
    res.status(404).json({ message: 'Rider not found' });
  }
};

// @desc    Activate rider
// @route   PUT /api/riders/:id/activate
// @access  Private/Admin
const activateRider = async (req, res) => {
  const rider = await Rider.findById(req.params.id);

  if (rider) {
    rider.status = 'active';
    const updatedRider = await rider.save();
    res.json(updatedRider);
  } else {
    res.status(404).json({ message: 'Rider not found' });
  }
};

module.exports = {
  getAllRiders,
  getRiderById,
  updateRider,
  deleteRider,
  suspendRider,
  activateRider,
};
