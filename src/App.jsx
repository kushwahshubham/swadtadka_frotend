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



import React from "react";
import Home from "./pages/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NotFound from "./components/NotFound";
import RestaurantsPage from "./pages/RestaurantsPage";
import Desserts from "./components/Desserts"
import Main_instamart from "./components/Main_instamart";
import Signup from "./components/Signup";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/restaurants" element={<RestaurantsPage />} />
        <Route path="/collection/:id" element={<Desserts />} />
        <Route path="/instamart" element={<Main_instamart />} />
        <Route path="/singup" element={<Signup />} />


        <Route path="*" element={<NotFound />} />
      </Routes>

      
    </BrowserRouter>
  );
}

export default App;