import React from 'react'

const Users = () => {
  const users = [
    { id: 1, name: 'Shubham', email: 'shubham@gmail.com' },
    { id: 2, name: 'Rahul', email: 'rahul@gmail.com' },
    { id: 3, name: 'Priya', email: 'priya@gmail.com' },
    { id: 4, name: 'Anjali', email: 'anjali@gmail.com' },
    { id: 5, name: 'Vikram', email: 'vikram@gmail.com' },
  ]

  return (
    <div>
      <h1 className='text-2xl font-bold mb-4'>Users List</h1>

      <table className='w-full bg-white shadow rounded'>
        <thead>
          <tr className='bg-gray-200'>
            <th className='p-3'>ID</th>
            <th className='p-3'>Name</th>
            <th className='p-3'>Email</th>
          </tr>
        </thead>

        <tbody>
          {users.map(u => (
            <tr key={u.id} className='text-center border-t'>
              <td className='p-3'>{u.id}</td>
              <td className='p-3'>{u.name}</td>
              <td className='p-3'>{u.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Users
