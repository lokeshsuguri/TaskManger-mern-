const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const User = require('../models/User');

// admin only: list users
router.get('/', auth, role('admin'), async (req,res)=>{
  const users = await User.find().select('-password').sort({createdAt:-1});
  res.json(users);
});

// admin only: patch role
router.patch('/:id/role', auth, role('admin'), async (req,res)=>{
  const { role } = req.body;
  if(!['admin','member'].includes(role)) return res.status(400).json({message:'Invalid role'});
  const user = await User.findById(req.params.id);
  if(!user) return res.status(404).json({message:'Not found'});
  user.role = role;
  await user.save();
  res.json({message:'Updated', user: {id:user._id, name:user.name, email:user.email, role:user.role}});
});

module.exports = router;
