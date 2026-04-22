// import React from "react";
// import Home from "./pages/Home";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Comonui from "./components/Comonui";
// import NotFound from "./components/NotFound";
// import RestaurantsPage from "./pages/RestaurantsPage";

// function App() {
//   return (
//     <>
//       <BrowserRouter>
//         {/* <Navbar/> */}
//         <Routes>
//           <Route>
//             <Route path="/" element={<Home />} />
//             {/* <Route path="/Collection/:id" element={<Comonui/>}/> */}
//             <Route path="/restaurants" element={<RestaurantsPage/>} />
//             <Route path="*" element={<NotFound/>}/>
//           </Route>

//         </Routes>
//       </BrowserRouter>
//     </>
//   );
// }

// export default App;
/////////////////////////////////////////////////////////////////////////
// import React from 'react'
// import Home from './pages/Home'
// import { BrowserRouter, Routes, Route } from 'react-router-dom'
// import NotFound from './components/NotFound'
// import RestaurantsPage from './pages/RestaurantsPage'
// import Desserts from './components/Desserts'
// import Main_instamart from './components/Main_instamart'
// import Signup from './components/Signup'
// import AdminDashboard from './components/AdminDashboard'
// import AdminHeader from './components/AdminHeader'
// import Dashboard from './components/Dashboard'
// import Users from './components/Users'
// import Orders from './components/Orders'

// // import Dashboard from './pages/Dashboard'
// // import Orders from './pages/Orders'
// // import Messages from './pages/Messages'
// // import Statistics from './pages/Statistics'
// // import Profile from './pages/Profile'

// function App () {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path='/' element={<Home />} />
//         <Route path='/restaurants' element={<RestaurantsPage />} />
//         <Route path='/collection/:id' element={<Desserts />} />
//         <Route path='/instamart' element={<Main_instamart />} />
//         <Route path='/singup' element={<Signup />} />
//         <Route path='/admindashboard' element={<AdminDashboard />} />
//         <Route path='/adminheader' element={<AdminHeader />} />;

        
//         {/* <Route path='/admindashboard' element={<AdminLayout />}> */}
//           {/* <Route index element={<Dashboard />} />
//           <Route path='users' element={<Users />} />
//           <Route path='orders' element={<Orders />} /> */}
       
//         <Route path='*' element={<NotFound />} />
//       </Routes>
//     </BrowserRouter>
//   )
// }

// export default App
////////////////////////////////////


import React from 'react'
import Home from './pages/Home'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NotFound from './components/NotFound'
import RestaurantsPage from './pages/RestaurantsPage'
import Desserts from './components/Desserts'
import Main_instamart from './components/Main_instamart'
import Signup from './components/Signup'
import Login from './components/Login'

// Admin Components
import AdminDashboard from './components/AdminDashboard'
import Dashboard from './components/Dashboard'
import Users from './components/Users'
import Orders from './components/Orders'

function App () {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path='/' element={<Home />} />
        <Route path='/restaurants' element={<RestaurantsPage />} />
        <Route path='/collection/:id' element={<Desserts />} />
        <Route path='/instamart' element={<Main_instamart />} />
        <Route path='/singup' element={<Signup />} />
        <Route path='/Login' element={<Login />} />

        {/* Admin Nested Routes */}
        <Route path='/admindashboard' element={<AdminDashboard />}>
          <Route index element={<Dashboard />} />
          <Route path='users' element={<Users />} />
          <Route path='orders' element={<Orders />} />
        </Route>

        {/* 404 */}
        <Route path='*' element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
//testing git
export default App
