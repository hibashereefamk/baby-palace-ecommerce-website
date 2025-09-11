import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import './register.css'
import axios from 'axios'

function Login () {
  const [person, setPerson] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleChnge = e => {
    setPerson({ ...person, [e.target.name]: e.target.value })
  }

  const submit = e => {
    e.preventDefault()

    if (!person.email || !person.password) {
      setError('All fields are required')
      return
    }

    axios
      .get(`http://localhost:3001/users`)

      .then(resp => {
        const finduser = resp.data.find(
          u => u.email === person.email && u.password === person.password
        )
        if (finduser){
          if (finduser.status === 'blocked') {
            setError('this account blocked')
          } else {
            if (finduser.role === 'admin') {
            navigate('/admin')
          } else {
            navigate('/')
          }
          localStorage.setItem('id', finduser.id)
          localStorage.setItem('role', finduser.role)
          localStorage.setItem('user', JSON.stringify(finduser))
          }
          
        } else {
          setError('Invalid email or password')
        }
      })
      .catch(err => {
        console.error(err)
        setError('Server error, try again')
      })
  }

  return (
    <div className='body'>
      <div className='container'>
        <form onSubmit={submit}>
          <h1>Login</h1>
          <input
            type='email'
            name='email'
            value={person.email}
            placeholder='enter your email'
            onChange={handleChnge}
          />
          <br />
          <input
            type='password'
            name='password'
            value={person.password}
            placeholder='enter your password'
            onChange={handleChnge}
          />
          <br />
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <button>Login</button>
          <p style={{ color: 'black' }}>
            Do'nt have an account?<Link to='/register'>register</Link>{' '}
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login
