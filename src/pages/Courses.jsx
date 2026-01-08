// import { FaClock, FaMoon, FaSun, FaRupeeSign } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";


// const courseList = [
//   { name: "MERN Stack", price: 16000, duration: "3 months", shift: "Morning/Evening" },
//   { name: "JAVA", price: 10000, duration: "3 months", shift: "Morning/Evening" },
//   { name: "App Development", price: 25000, duration: "3 months", shift: "Morning/Evening" },
//   { name: "Python with Django", price: 18000, duration: "2 months", shift: "Evening" },
//   { name: "Data Science", price: 1400, duration: "1.5 months", shift: "Morning" },
//   { name: "Cybersecurity", price: 25000, duration: "6 months", shift: "Evening" },
// ];

// export default function Courses() {
//   const navigate = useNavigate();

//   return (
//     <div className="px-6 py-12 max-w-6xl mx-auto space-y-10">
//       <h1 className="text-4xl font-bold text-center text-blue-700 mb-6">Our Courses</h1>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//         {courseList.map((course, index) => (
//           <div
//             key={index}
//             className="bg-white border rounded-2xl p-6 shadow-md hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300"
//           >
//             <h2 className="text-2xl font-bold text-gray-800 mb-3">{course.name}</h2>

//             <p className="flex items-center gap-2 text-green-600 font-semibold mb-2">
//               <FaRupeeSign /> Price: Rs. {course.price}
//             </p>

//             <p className="flex items-center gap-2 text-gray-700 mb-2">
//               <FaClock /> Duration: {course.duration}
//             </p>

//             <p className="flex items-center gap-2 text-gray-700">
//               {course.shift.includes("Morning") && <FaSun className="text-yellow-400" />}
//               {course.shift.includes("Evening") && <FaMoon className="text-gray-500" />}
//               Shift: {course.shift}
//             </p>

//             <button onClick={() => navigate("/#enroll")}
//               className="mt-4 w-full bg-gradient-to-r from-green-400 to-blue-500 text-white py-2 rounded-xl font-semibold hover:scale-105 transform transition duration-300">
//               Enroll Now
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


// import { FaClock, FaMoon, FaSun, FaRupeeSign } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// const courseList = [
//   { name: "MERN Stack", price: 16000, duration: "3 months", shift: "Morning/Evening" },
//   { name: "JAVA", price: 10000, duration: "3 months", shift: "Morning/Evening" },
//   { name: "App Development", price: 25000, duration: "3 months", shift: "Morning/Evening" },
//   { name: "Python with Django", price: 18000, duration: "2 months", shift: "Evening" },
//   { name: "Data Science", price: 14000, duration: "1.5 months", shift: "Morning" },
//   { name: "Cybersecurity", price: 25000, duration: "6 months", shift: "Evening" },
// ];

// export default function Courses() {
//   const navigate = useNavigate();

//   return (
//     <div className="px-6 py-14 max-w-7xl mx-auto space-y-12">
      
//       {/* Heading */}
//       <h1 className="text-4xl md:text-5xl font-bold text-center text-blue-700 animate-fade-in-up">
//         Our Courses
//       </h1>

//       {/* Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
//         {courseList.map((course, index) => (
//           <div
//             key={index}
//             style={{ animationDelay: `${index * 120}ms` }}
//             className="group bg-white/80 backdrop-blur-lg border border-gray-200 rounded-3xl p-7
//                        shadow-lg hover:shadow-2xl
//                        transform transition-all duration-500
//                        hover:-translate-y-3 hover:scale-[1.02]
//                        animate-fade-in-up"
//           >
//             {/* Course Title */}
//             <h2 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-blue-700 transition">
//               {course.name}
//             </h2>

//             {/* Price */}
//             <p className="flex items-center gap-3 text-green-600 font-semibold mb-3">
//               <FaRupeeSign className="group-hover:scale-110 transition" />
//               Rs. {course.price}
//             </p>

//             {/* Duration */}
//             <p className="flex items-center gap-3 text-gray-700 mb-3">
//               <FaClock className="text-blue-500" />
//               {course.duration}
//             </p>

//             {/* Shift */}
//             <p className="flex items-center gap-3 text-gray-700 mb-6">
//               {course.shift.includes("Morning") && (
//                 <FaSun className="text-yellow-400 animate-pulse" />
//               )}
//               {course.shift.includes("Evening") && (
//                 <FaMoon className="text-indigo-500" />
//               )}
//               {course.shift}
//             </p>

//             {/* Button */}
//             <button
//               onClick={() => navigate("/#enroll")}
//               className="relative overflow-hidden w-full bg-gradient-to-r from-blue-500 to-green-400
//                          text-white py-3 rounded-2xl font-semibold
//                          transition-all duration-300
//                          hover:shadow-xl hover:scale-105"
//             >
//               <span className="relative z-10">Enroll Now</span>
//               <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition" />
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


import {
  FaClock,
  FaMoon,
  FaSun,
  FaRupeeSign,
} from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import { courses } from "../data/courses";

export default function Courses() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get query from URL
  const params = new URLSearchParams(location.search);
  const searchQuery = params.get("search") || "";

  const normalize = (text) => text.toLowerCase();

  // Match only words starting with the query
  const filteredCourses = searchQuery
    ? courses.filter((course) =>
        course.title
          .split(" ")
          .some((word) => normalize(word).startsWith(normalize(searchQuery)))
      )
    : courses;

  return (
    <div className="px-6 py-14 max-w-7xl mx-auto space-y-12">
      <h1 className="text-4xl md:text-5xl font-bold text-center text-blue-700 animate-fade-in-up">
        Our Courses
      </h1>

      {searchQuery && filteredCourses.length === 0 && (
        <p className="text-center text-red-500 text-lg font-semibold animate-fade-in-up">
          No courses found for "{searchQuery}"
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredCourses.map((course, index) => (
          <div
            key={course.id}
            style={{ animationDelay: `${index * 120}ms` }}
            className="group bg-white/80 backdrop-blur-lg border border-gray-200 rounded-3xl p-7
                       shadow-lg hover:shadow-2xl
                       transform transition-all duration-500
                       hover:-translate-y-3 hover:scale-[1.02]
                       animate-fade-in-up"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-blue-700 transition">
              {course.title}
            </h2>

            <p className="flex items-center gap-3 text-green-600 font-semibold mb-3">
              <FaRupeeSign /> Rs. {course.price}
            </p>

            <p className="flex items-center gap-3 text-gray-700 mb-3">
              <FaClock className="text-blue-500" />
              {course.duration}
            </p>

            <p className="flex items-center gap-3 text-gray-700 mb-6">
              {course.shift.includes("Morning") && (
                <FaSun className="text-yellow-400 animate-pulse" />
              )}
              {course.shift.includes("Evening") && (
                <FaMoon className="text-indigo-500" />
              )}
              {course.shift}
            </p>

            <button
              onClick={() => navigate("/#enroll")}
              className="relative overflow-hidden w-full bg-gradient-to-r from-blue-500 to-green-400
                         text-white py-3 rounded-2xl font-semibold
                         transition-all duration-300
                         hover:shadow-xl hover:scale-105"
            >
              <span className="relative z-10">Enroll Now</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
