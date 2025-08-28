const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Task = require('../models/Task');

router.get('/overview', auth, async (req,res)=>{
  const total = await Task.countDocuments();
  const byStatusAgg = await Task.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
  const overdue = await Task.countDocuments({ dueDate: { $lt: new Date() }, status: { $ne: 'done' }});
  const byPriority = await Task.aggregate([{ $group: { _id: '$priority', count: { $sum:1 } } }]);
  res.json({
    total,
    byStatus: byStatusAgg.reduce((acc,i)=>{acc[i._id]=i.count; return acc;},{})
    ,overdue,
    byPriority: byPriority.reduce((acc,i)=>{acc[i._id]=i.count; return acc;},{})
  });
});

module.exports = router;
