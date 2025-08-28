import React, {useState, useEffect} from 'react';
import API from '../api';
import TaskForm from './TaskForm';
export default function Tasks({user}){
  const [tasks,setTasks]=useState([]); const [page,setPage]=useState(1);
  const [total,setTotal]=useState(0); const [filters,setFilters]=useState({search:'',status:'',priority:''});
  const [editing,setEditing]=useState(null);
  useEffect(()=>{ fetchTasks(); },[page,filters]);
  async function fetchTasks(){
    const q = new URLSearchParams({page,limit:8,...filters});
    const {data} = await API.get('/tasks?'+q.toString());
    setTasks(data.tasks); setTotal(data.total);
  }
  async function remove(id){
    if(!confirm('Delete task?')) return;
    await API.delete('/tasks/'+id);
    fetchTasks();
  }
  return (
    <div className="card">
      <h2>Tasks</h2>
      <TaskForm onSaved={()=>{ fetchTasks(); setEditing(null); }} editing={editing} />
      <div className="filters">
        <input placeholder="Search" value={filters.search} onChange={e=>setFilters({...filters,search:e.target.value})} />
        <select value={filters.status} onChange={e=>setFilters({...filters,status:e.target.value})}>
          <option value="">All status</option><option value="todo">To do</option><option value="in-progress">In progress</option><option value="done">Done</option>
        </select>
        <select value={filters.priority} onChange={e=>setFilters({...filters,priority:e.target.value})}>
          <option value="">Any priority</option><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
        </select>
        <button className="btn ghost" onClick={()=>{ setFilters({search:'',status:'',priority:''}); setPage(1); }}>Clear</button>
      </div>
      <div className="tasks-list">
        {tasks.map(t=>(
          <div key={t._id} className="task">
            <div>
              <strong>{t.title}</strong>
              <div className="meta">{t.description || ''} • {t.assignee?.name || 'Unassigned'} • {t.priority} • {new Date(t.dueDate||t.createdAt).toLocaleDateString()}</div>
            </div>
            <div style={{display:'flex',gap:8}}>
              <button className="btn ghost" onClick={()=>setEditing(t)}>Edit</button>
              <button className="btn" onClick={()=>remove(t._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      <div className="pager">
        <button className="btn ghost" disabled={page<=1} onClick={()=>setPage(p=>p-1)}>Prev</button>
        <div className="badge">Page {page}</div>
        <button className="btn ghost" disabled={page*8>=total} onClick={()=>setPage(p=>p+1)}>Next</button>
      </div>
    </div>
  )
}
