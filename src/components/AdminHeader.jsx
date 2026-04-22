// import React from "react";
// import { Search, Bell } from "lucide-react";

// const AdminHeader = () => {
//   return (
//     <div className="fixed top-0 left-64 right-0 h-16 bg-white shadow flex items-center justify-between px-6 z-50">
      
//       {/* Left */}
//       <h1 className="text-lg font-semibold">Hello, Mike!</h1>

//       {/* Center Search */}
//       <div className="flex items-center bg-gray-100 px-3 py-2 rounded-full w-1/3">
//         <Search size={16} className="text-gray-500" />
//         <input
//           type="text"
//           placeholder="Search anything here..."
//           className="bg-transparent outline-none ml-2 w-full text-sm"
//         />
//       </div>

//       {/* Right */}
//       <div className="flex items-center gap-4">
//         <div className="p-2 bg-gray-100 rounded-full cursor-pointer">
//           <Bell size={18} />
//         </div>

//         <img
//           src="https://i.pravatar.cc/40"
//           alt="profile"
//           className="w-10 h-10 rounded-full border-2 border-green-500"
//         />
//       </div>
//     </div>
//   );
// };

// export default AdminHeader;








import React from "react";
import { Search, Bell } from "lucide-react";

const AdminHeader = () => {
  return (
    <div className="fixed top-0 left-64 right-0 h-16 bg-white shadow flex items-center justify-between px-6 z-50">
      
      {/* Left */}
      <h1 className="text-lg font-semibold">Hello, Mike!</h1>

      {/* Center Search */}
      <div className="flex items-center bg-gray-100 px-3 py-2 rounded-full w-1/3">
        <Search size={16} className="text-gray-500" />
        <input
          type="text"
          placeholder="Search anything here..."
          className="bg-transparent outline-none ml-2 w-full text-sm"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <div className="p-2 bg-gray-100 rounded-full cursor-pointer">
          <Bell size={18} />
        </div>

        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="w-10 h-10 rounded-full border-2 border-green-500"
        />
      </div>
    </div>
  );
};

export default AdminHeader;