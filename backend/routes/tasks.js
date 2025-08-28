const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const Task = require('../models/Task');
const Activity = require('../models/Activity');
const { body, validationResult } = require('express-validator');

// create task
router.post('/', auth, [
  body('title').notEmpty()
], async (req,res)=>{
  const errors = validationResult(req);
  if(!errors.isEmpty()) return res.status(400).json({errors: errors.array()});
  try{
    const data = {...req.body, createdBy: req.user._id};
    const task = new Task(data);
    await task.save();
    await Activity.create({action:'create', task:task._id, user:req.user._id, meta: {taskTitle: task.title}});
    res.json(task);
  }catch(e){ res.status(500).json({message:e.message}); }
});

// list tasks with filters, search, pagination, sorting
router.get('/', auth, async (req,res)=>{
  const { page = 1, limit = 10, status, priority, assignee, search, sortBy='createdAt', sortDir='desc', tags } = req.query;
  const q = {};
  if(status) q.status = status;
  if(priority) q.priority = priority;
  if(assignee) q.assignee = assignee;
  if(tags) q.tags = { $in: Array.isArray(tags) ? tags : tags.split(',')};
  if(search) q.$or = [
    { title: new RegExp(search, 'i') },
    { description: new RegExp(search, 'i') }
  ];
  // members can only see their tasks and public tasks; admins see all
  if(req.user.role === 'member') q.$or = q.$or || [], q.$or.push({ assignee: req.user._id }, { createdBy: req.user._id });
  const skip = (parseInt(page)-1) * parseInt(limit);
  const total = await Task.countDocuments(q);
  const tasks = await Task.find(q).populate('assignee','name email').populate('createdBy','name email')
    .sort({[sortBy]: sortDir === 'asc' ? 1 : -1}).skip(skip).limit(parseInt(limit));
  res.json({ total, page: parseInt(page), limit: parseInt(limit), tasks });
});

// get single
router.get('/:id', auth, async (req,res)=>{
  const task = await Task.findById(req.params.id).populate('assignee','name email');
  if(!task) return res.status(404).json({message:'Not found'});
  res.json(task);
});

// update
router.put('/:id', auth, async (req,res)=>{
  const task = await Task.findById(req.params.id);
  if(!task) return res.status(404).json({message:'Not found'});
  // members can only update their tasks
  if(req.user.role === 'member' && (!task.assignee || task.assignee.toString() !== req.user._id.toString()) && task.createdBy.toString() !== req.user._id.toString()){
    return res.status(403).json({message:'Forbidden'});
  }
  Object.assign(task, req.body);
  await task.save();
  await Activity.create({action:'update', task:task._id, user:req.user._id, meta:{updatedFields: Object.keys(req.body)}});
  res.json(task);
});

// delete
router.delete('/:id', auth, async (req,res)=>{
  const task = await Task.findById(req.params.id);
  if(!task) return res.status(404).json({message:'Not found'});
  // only admin or creator can delete
  if(req.user.role !== 'admin' && task.createdBy.toString() !== req.user._id.toString()){
    return res.status(403).json({message:'Forbidden'});
  }
  await task.remove();
  await Activity.create({action:'delete', task:task._id, user:req.user._id, meta:{}});
  res.json({message:'Deleted'});
});

// activity log
router.get('/:id/activity', auth, async (req,res)=>{
  const acts = await Activity.find({task: req.params.id}).populate('user','name email').sort({createdAt:-1});
  res.json(acts);
});

module.exports = router;
