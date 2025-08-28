import React, {useState} from 'react';
import API from '../api';
export default function Register({onLogin}){
  const [name,setName]=useState(''), [email,setEmail]=useState(''), [password,setPassword]=useState(''), [err,setErr]=useState('');
  async function submit(e){
    e.preventDefault();
    try{
      const {data} = await API.post('/auth/register',{name,email,password});
      onLogin(data.token, data.user);
    }catch(e){ setErr(e.response?.data?.message || 'Register failed'); }
  }
  return (
    <div className="card" style={{minWidth:320}}>
      <h3>Create account</h3>
      <form onSubmit={submit}>
        <input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <div style={{height:8}}/>
        <button className="btn">Register</button>
        {err && <div style={{color:'#ffb4b4',marginTop:8}}>{err}</div>}
      </form>
    </div>
  );
}
