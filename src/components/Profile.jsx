import React, { useEffect, useState } from 'react'
import api from '../api'

function Profile() {
  const [user, setUser] = useState([])
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/profile')
        console.log(res)
        setUser(res.data.user)
      }
      catch (err) {
        console.log(err.message)
      }
    }
    fetchProfile()
  }, [])
  return (
    <div>
      <h2>Profile Details</h2>
      <p>Id:{user.id}</p>
      <p>Username:{user.username}</p>
      <p>Role:{user.usertype}</p>
    </div>
  )
}

export default Profile