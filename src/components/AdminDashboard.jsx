// import React from 'react'
// import AdminSidebar from './AdminSidebar'
// import AdminHeader from './AdminHeader'

// function AdminDashboard() {
//   return (
//     <>
//     <AdminHeader/>
//     <AdminSidebar/>
//     </>
//   )
// }

// export default AdminDashboard
import React from 'react'
import { Outlet } from 'react-router-dom'
import AdminSidebar from './AdminSidebar'
import AdminHeader from './AdminHeader'

const AdminLayout = () => {
  return (
    <div>
      {/* Sidebar */}
      <AdminSidebar />

      {/* Header */}
      <AdminHeader />

      {/* Dynamic Content */}
      <div className='ml-64 mt-16 p-6 bg-gray-50 min-h-screen'>
        <Outlet />
      </div>
    </div>
  )
}

export default AdminLayout
