import axios from 'axios'
import React, { useEffect, useState ,useMemo} from 'react'
import './users.css';

function Users() {
  const [users,setUsers]=useState([]);
  const [search,setSeach]=useState('');
  const [userfilter,setUserFilter]=useState('all')
  const userid=localStorage.getItem('role')
 
  useEffect(()=>{
   axios.get(`http://localhost:3001/users`)
   .then((res)=>setUsers(res.data))
   .catch((err)=>console.error(err))
  },[userid]);
  const toggleStatus=(user)=>{
   const mode=user.status==='active'?"blocked":"active";
   axios.patch(`http://localhost:3001/users/${user.id}`,{status:mode})
   .then((resp)=> { 
    setUsers((prevuser)=>
    prevuser.map((u)=>u.id===user.id?{...u,status:resp.data.status}:u));
  })
   .catch((err)=>console.log(err))

  }
  
const filteredUsers = useMemo(() => {
  let result = users.filter((u) => {
    const searchLower = search.toLowerCase();

    const matchesSearch =
      u.username?.toLowerCase().includes(searchLower) ||
      u.email?.toLowerCase().includes(searchLower) ||
      u.id?.toString().toLowerCase().includes(searchLower) ||
      u.number?.toString().includes(searchLower);

    const matchesCategory =
      userfilter === "all" || u.status?.toLowerCase() === userfilter;

    return matchesSearch && matchesCategory;
  });

  return result;
}, [users, userfilter, search]);

  return (
    <div className='user'>
      <h2>Customer's List</h2>
      <div className='filter-products'>
        <select  onChange={(e)=>setUserFilter(e.target.value)} value={userfilter}>
          <option value={"all"}>All</option>
          <option  value={"active"}>Active Users</option>
          <option  value={"blocked"}>Blocked Users</option>
        </select>
        <input className="filter-product" id='searsch' type='text' value={search} placeholder='search............'onChange={(e)=>setSeach(e.target.value)}/>
      </div>
     <div className='user-container'>{ filteredUsers.length>0?(filteredUsers.map((u)=>
      <div className='user-list'>
        <h3>{u.username.toUpperCase()}</h3>
        <p>Email<b>:</b> {u.email}</p>
        <p>Contact<b>:</b> {u.number}</p>
        <p>Id<b>:</b> {u.id}</p>
        <p>orders<b>:</b> {u.orders.length}</p>
        <p>status<b>:</b> <span style={{color:u.status==="active"?"green":"red"}}>{u.status}</span></p>
        <button style={{backgroundColor:u.status==="active"?"green":"red"}} 
        onClick={()=>toggleStatus(u)}>{u.status==='active'?"Block":"Unblock"}</button>
      </div>
     )):(<p>no users have</p>)}</div>
    </div>
  )
}

export default Users
