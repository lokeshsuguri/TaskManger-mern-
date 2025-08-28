const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

router.post('/register', [
  body('name').notEmpty(),
  body('email').isEmail(),
  body('password').isLength({min:6})
], async (req,res)=>{
  const errors = validationResult(req);
  if(!errors.isEmpty()) return res.status(400).json({errors: errors.array()});
  const {name,email,password} = req.body;
  try{
    let user = await User.findOne({email});
    if(user) return res.status(400).json({message:'Email already exists'});
    user = new User({name,email,password});
    // first user becomes admin (convenience)
    const count = await User.countDocuments();
    if(count === 0) user.role = 'admin';
    await user.save();
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET || 'change_this_secret', {expiresIn: process.env.JWT_EXPIRES_IN || '7d'});
    res.json({token, user: {id:user._id, name:user.name, email:user.email, role:user.role}});
  }catch(e){
    res.status(500).json({message:e.message});
  }
});

router.post('/login', [
  body('email').isEmail(),
  body('password').exists()
], async (req,res)=>{
  const errors = validationResult(req);
  if(!errors.isEmpty()) return res.status(400).json({errors: errors.array()});
  const {email, password} = req.body;
  try{
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({message:'Invalid creds'});
    const ok = await user.comparePassword(password);
    if(!ok) return res.status(400).json({message:'Invalid creds'});
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET || 'change_this_secret', {expiresIn: process.env.JWT_EXPIRES_IN || '7d'});
    res.json({token, user: {id:user._id, name:user.name, email:user.email, role:user.role}});
  }catch(e){
    res.status(500).json({message:e.message});
  }
});

module.exports = router;
