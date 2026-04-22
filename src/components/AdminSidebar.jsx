import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  ShoppingCart,
  Mail,
  BarChart2,
  User
} from 'lucide-react'

const AdminSidebar = () => {
  const location = useLocation()

  const menu = [
    {
      label: 'Overview',
      path: '/admindashboard',
      icon: <LayoutDashboard size={18} />
    },
    { label: 'Users', path: '/admindashboard/users', icon: <User size={18} /> },
    {
      label: 'Orders',
      path: '/admindashboard/orders',
      icon: <ShoppingCart size={18} />
    },
    {
      label: 'Messages',
      path: '/admindashboard/messages',
      icon: <Mail size={18} />
    },
    {
      label: 'Statistics',
      path: '/admindashboard/statistics',
      icon: <BarChart2 size={18} />
    }
  ]

  return (
    <div className='fixed top-0 left-0 h-screen w-64 bg-gray-100 shadow-lg'>
      <div className='p-6 text-green-600 font-bold text-xl'>Swadtadka</div>

      <div className='px-4'>
        {menu.map((item, i) => (
          <Link key={i} to={item.path}>
            <div
              className={`flex items-center gap-3 p-3 rounded-lg mb-2 cursor-pointer
              ${
                location.pathname === item.path
                  ? 'bg-green-100 text-green-600'
                  : 'hover:bg-gray-200'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default AdminSidebar
