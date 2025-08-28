import React, {useEffect, useState} from 'react';
import API from '../api';
export default function AdminUsers(){
  const [users,setUsers]=useState([]);
  useEffect(()=>{ fetch(); },[]);
  async function fetch(){ const {data} = await API.get('/users'); setUsers(data); }
  async function changeRole(id,role){ await API.patch('/users/'+id+'/role',{role}); fetch(); }
  return (
    <div className="card aside-section">
      <h3>Admin: Users</h3>
      {users.map(u=>(
        <div key={u._id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:8,marginTop:8}}>
          <div><strong>{u.name}</strong><div style={{fontSize:13,color:'#9aa4b2'}}>{u.email}</div></div>
          <div>
            <select value={u.role} onChange={e=>changeRole(u._id, e.target.value)}><option value="member">Member</option><option value="admin">Admin</option></select>
          </div>
        </div>
      ))}
    </div>
  );
}
