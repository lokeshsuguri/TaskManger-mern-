const mongoose = require('mongoose');
const ActivitySchema = new mongoose.Schema({
  action: {type:String, required:true},
  task: { type: mongoose.Schema.Types.ObjectId, ref: 'Task' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  meta: {type: Object},
  createdAt: {type: Date, default: Date.now}
});
module.exports = mongoose.model('Activity', ActivitySchema);
