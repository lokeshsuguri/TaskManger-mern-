import React, {useEffect, useState} from 'react';
import API from '../api';
export default function StatsWidget(){
  const [stats,setStats]=useState(null);
  useEffect(()=>{ API.get('/stats/overview').then(r=>setStats(r.data)).catch(()=>{}); },[]);
  if(!stats) return <div className="card aside-section"><h4>Stats</h4><div className="meta">Loading...</div></div>;
  return (
    <div className="card aside-section">
      <h4>Stats Overview</h4>
      <div className="meta">Total tasks: {stats.total}</div>
      <div className="meta">Overdue: {stats.overdue}</div>
      <div style={{marginTop:8}}>
        <div className="meta">By status:</div>
        {Object.entries(stats.byStatus||{}).map(([k,v])=> <div key={k} className="meta">{k}: {v}</div>)}
      </div>
    </div>
  );
}
