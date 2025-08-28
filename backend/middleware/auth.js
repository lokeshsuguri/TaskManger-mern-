const jwt = require('jsonwebtoken');
const User = require('../models/User');
module.exports = async function(req,res,next){
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if(!token) return res.status(401).json({message:'No token'});
  try{
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'change_this_secret');
    const user = await User.findById(payload.id).select('-password');
    if(!user) return res.status(401).json({message:'Invalid token'});
    req.user = user;
    next();
  }catch(e){
    return res.status(401).json({message:'Unauthorized', error: e.message});
  }
};
