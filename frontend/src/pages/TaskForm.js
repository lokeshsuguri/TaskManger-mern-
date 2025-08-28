import React, {useState, useEffect} from 'react';
import API from '../api';
export default function TaskForm({onSaved, editing}){
  const [title,setTitle]=useState(''), [description,setDescription]=useState(''), [priority,setPriority]=useState('medium'),
    [status,setStatus]=useState('todo'), [dueDate,setDueDate]=useState('');
  useEffect(()=>{ if(editing){ setTitle(editing.title||''); setDescription(editing.description||''); setPriority(editing.priority||'medium'); setStatus(editing.status||'todo'); setDueDate(editing.dueDate?editing.dueDate.split('T')[0]:''); } },[editing]);
  async function submit(e){
    e.preventDefault();
    const payload = { title, description, priority, status, dueDate: dueDate || null };
    if(editing){
      await API.put('/tasks/'+editing._id, payload);
    }else{
      await API.post('/tasks', payload);
    }
    setTitle(''); setDescription(''); setPriority('medium'); setStatus('todo'); setDueDate('');
    onSaved && onSaved();
  }
  return (
    <form onSubmit={submit} style={{marginBottom:12}}>
      <input placeholder="Task title" value={title} onChange={e=>setTitle(e.target.value)} required />
      <textarea placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
      <div style={{display:'flex',gap:8}}>
        <select value={priority} onChange={e=>setPriority(e.target.value)}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select>
        <select value={status} onChange={e=>setStatus(e.target.value)}><option value="todo">To do</option><option value="in-progress">In progress</option><option value="done">Done</option></select>
        <input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} />
        <button className="btn" type="submit">{editing ? 'Update' : 'Create'}</button>
      </div>
    </form>
  );
}
