// import { useState, useEffect } from "react";
// import { FaTag, FaClock, FaMapMarkerAlt } from "react-icons/fa";

// // Sample courses data

// const courseList = [
//   { name: "MERN Stack", duration: "3 months", shift: "Morning/Evening" },
//   { name: "JAVA", price: 10000, duration: "3 months", shift: "Morning/Evening" },
//   { name: "App Development", price: 25000, duration: "3 months", shift: "Morning/Evening" },
//   { name: "Python with Django", price: 18000, duration: "2 months", shift: "Evening" },
//   { name: "Data Science", price: 1400, duration: "1.5 months", shift: "Morning" },
//   { name: "Cybersecurity", price: 25000, duration: "6 months", shift: "Evening" },
// ];

// const images = [
//   "https://img.freepik.com/free-photo/html-css-collage-concept-with-person_23-2150062008.jpg?semt=ais_user_personalization&w=740&q=80",
//   "https://www.sngular.com/images/2/2911/hero_s/working-on-code-2023-11-27-05-22-24-utc.webp",
//   "https://plus.unsplash.com/premium_photo-1678565869434-c81195861939?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c29mdHdhcmUlMjBlbmdpbmVlcmluZ3xlbnwwfHwwfHx8MA%3D%3D",
// ];

// export default function Home() {
//   const [current, setCurrent] = useState(0);
//   const [readMore, setReadMore] = useState(false);

//   useEffect(() => {
//     if (window.location.hash === "#enroll") {
//       const section = document.getElementById("enroll");
//       section?.scrollIntoView({ behavior: "smooth" });
//     }
//   }, []);


//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrent(prev => (prev + 1) % images.length);
//     }, 3000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="space-y-16 px-8 py-10">

//       {/* Hero Section */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center max-w-7xl mx-auto">
//         <div className="space-y-4">
//           <h1 className="text-4xl font-bold text-blue-700">Welcome to Coding Nepal</h1>
//           <p className="text-lg text-gray-700 text-justify">
//             {readMore
//               ? `Coding Nepal is the premier IT training institute offering top-notch courses in web development, app development, data science, and more.
//                  Our expert trainers provide hands-on practical training and real-world projects to ensure you gain the skills needed to excel in the IT industry. 
//                  We focus on industry-oriented curriculum, career guidance, and placement assistance for all students. Join us to learn the latest technologies, enhance your career opportunities, and become part of a growing IT community in Nepal.`
//               : `Coding Nepal is the premier IT training institute offering top-notch courses in web development, app development, data science, and more...`}
//           </p>
//           <button
//             className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition font-semibold"
//             onClick={() => setReadMore(!readMore)}
//           >
//             {readMore ? "Read Less" : "Read More"}
//           </button>
//         </div>

//         <div className="relative w-full h-80 md:h-96">
//           <img
//             src={images[current]}
//             alt="carousel"
//             className="w-full h-full object-cover rounded-3xl shadow-lg hover:scale-105 transition-transform duration-500"
//           />
//         </div>
//       </div>

//       {/* Courses Section */}
//       <div className="text-center">
//         <h2 className="text-3xl font-semibold text-blue-700">Our Services</h2>
//         <p className="text-gray-700 mt-2">
//           Learn from industry experts and gain practical skills to kickstart your IT career.
//         </p>
//       </div>

//       {/* Display Courses */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
//         {courseList.map((course, index) => (
//           <div key={index} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition duration-900 transform hover:scale-105">
//             <h3 className="text-xl font-bold text-blue-700 mb-4">{course.name}</h3>
//             <div className="space-y-2">
//               <div className="flex items-center gap-2 text-gray-700">
//                 <FaTag className="text-green-500" />
//                 <span>Price: Rs. {course.price}</span>
//               </div>
//               <div className="flex items-center gap-2 text-gray-700">
//                 <FaClock className="text-yellow-500" />
//                 <span>Duration: {course.duration}</span>
//               </div>
//               <div className="flex items-center gap-2 text-gray-700">
//                 <FaMapMarkerAlt className="text-red-500" />
//                 <span>Shift: {course.shift}</span>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Enroll Form */}
//       <div id="enroll" className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 mt-10">
//         <h2 className="text-2xl font-bold mb-6 text-blue-700 text-center">Enroll in a Course</h2>
//         <form className="space-y-5">

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <input
//               type="text"
//               placeholder="Your Name"
//               className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//             />
//             <input
//               type="number"
//               placeholder="Age"
//               className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//             />
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <input
//               type="text"
//               placeholder="Permanent Address"
//               className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//             />
//             <input
//               type="text"
//               placeholder="Temporary Address"
//               className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//             />
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <input
//               type="tel"
//               placeholder="Phone Number"
//               className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//             />
//             <input
//               type="email"
//               placeholder="Email"
//               className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//             />
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <input
//               type="text"
//               placeholder="Qualification"
//               className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//             />
//             <select className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition">
//               <option>MERN Stack</option>
//               <option>App Development</option>
//               <option>Python with Django</option>
//               <option>Data Science</option>
//               <option>Cybersecurity</option>
//             </select>
//           </div>

//           <textarea
//             placeholder="Your Message"
//             className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//           ></textarea>

//           <button
//             type="submit"
//             className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-6 py-3 rounded-xl font-semibold w-full md:w-auto hover:scale-105 transform transition duration-300"
//           >
//             Submit
//           </button>

//         </form>
//       </div>
//     </div>
//   );
// }


import { useState, useEffect } from "react";
import { FaClock, FaMapMarkerAlt } from "react-icons/fa";

// Courses data
export const courses = [
  {
    id: 1,
    title: "MERN Stack",
    category: "Full Stack",
    duration: "3 months",
    shift: "Morning/Evening",
    details: {
      basics: "HTML, CSS, JavaScript, ES6",
      framework: "MongoDB, Express.js, React.js, Node.js",
      versionControl: "Git, GitHub",
      deployment: "Netlify, Vercel, Render",
      projects: "Full stack web apps, REST APIs",
    },
  },
  {
    id: 2,
    title: "JAVA",
    category: "Programming",
    duration: "3 months",
    shift: "Morning/Evening",
    details: {
      basics: "OOP concepts, Data Types, Loops, Arrays",
      framework: "Core Java, JDBC, Spring Basics",
      versionControl: "Git, GitHub",
      deployment: "JAR files, Basic server deployment",
      projects: "Console & mini Java applications",
    },
  },
  {
    id: 3,
    title: "App Development",
    category: "Mobile",
    duration: "3 months",
    shift: "Morning/Evening",
    details: {
      basics: "Programming fundamentals, UI concepts",
      framework: "Flutter / React Native",
      versionControl: "Git, GitHub",
      deployment: "Play Store basics, APK build",
      projects: "Android/iOS mobile apps",
    },
  },
  {
    id: 4,
    title: "Python with Django",
    category: "Backend",
    duration: "2 months",
    shift: "Evening",
    details: {
      basics: "Python syntax, OOP, Functions",
      framework: "Django, Django REST Framework",
      versionControl: "Git, GitHub",
      deployment: "PythonAnywhere, Render, AWS basics",
      projects: "Backend APIs & web apps",
    },
  },
  {
    id: 5,
    title: "Data Science",
    category: "Data",
    duration: "1.5 months",
    shift: "Morning",
    details: {
      basics: "Python, Statistics, Data Analysis",
      framework: "NumPy, Pandas, Matplotlib, Scikit-Learn",
      versionControl: "Git, GitHub",
      deployment: "Jupyter, Streamlit basics",
      projects: "Data analysis & ML mini projects",
    },
  },
  {
    id: 6,
    title: "Cybersecurity",
    category: "Security",
    duration: "6 months",
    shift: "Evening",
    details: {
      basics: "Networking, Linux, Security fundamentals",
      framework: "Kali Linux, Metasploit, Wireshark",
      versionControl: "Git basics",
      deployment: "Secure systems & cloud basics",
      projects: "Ethical hacking & security labs",
    },
  },
];

const images = [
  "https://img.freepik.com/free-photo/html-css-collage-concept-with-person_23-2150062008.jpg?semt=ais_user_personalization&w=740&q=80",
  "https://www.sngular.com/images/2/2911/hero_s/working-on-code-2023-11-27-05-22-24-utc.webp",
  "https://plus.unsplash.com/premium_photo-1678565869434-c81195861939?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c29mdHdhcmUlMjBlbmdpbmVlcmluZ3xlbnwwfHwwfHx8MA%3D%3D",
];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [readMore, setReadMore] = useState(false);

  useEffect(() => {
    if (window.location.hash === "#enroll") {
      document.getElementById("enroll")?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleEnrollNow = () => {
    document.getElementById("enroll")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="space-y-16 px-8 py-10">

      {/* Hero Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center max-w-7xl mx-auto">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-blue-700">Welcome to Coding Nepal</h1>
          <p className="text-lg text-gray-700 text-justify">
            {readMore
              ? `Coding Nepal is the premier IT training institute offering top-notch courses in web development, app development, data science, and more.
                 Our expert trainers provide hands-on practical training and real-world projects to ensure you gain the skills needed to excel in the IT industry. 
                 We focus on industry-oriented curriculum, career guidance, and placement assistance for all students. Join us to learn the latest technologies, enhance your career opportunities, and become part of a growing IT community in Nepal.`
              : `Coding Nepal is the premier IT training institute offering top-notch courses in web development, app development, data science, and more...`}
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition font-semibold"
              onClick={() => setReadMore(!readMore)}
            >
              {readMore ? "Read Less" : "Read More"}
            </button>
            <button
              className="bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-600 transition font-semibold"
              onClick={handleEnrollNow}
            >
              Enroll Now
            </button>
          </div>
        </div>

        <div className="relative w-full h-80 md:h-96">
          <img
            src={images[current]}
            alt="carousel"
            className="w-full h-full object-cover rounded-3xl shadow-lg hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>

      {/* Services Section */}
      <div className="text-center">
        <h2 className="text-3xl font-semibold text-blue-700">Our Services</h2>
        <p className="text-gray-700 mt-2">
          Learn from industry experts and gain practical skills to kickstart your IT career.
        </p>
      </div>

      {/* Display Courses */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {courses.map((course) => (
          <div key={course.id} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition duration-300 transform hover:scale-105">
            <h3 className="text-xl font-bold text-blue-700 mb-4">{course.title}</h3>
            <div className="space-y-2 text-gray-700">
              <div><strong>Category:</strong> {course.category}</div>
              <div className="flex items-center gap-2">
                <FaClock className="text-yellow-500" />
                <span>Duration: {course.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-red-500" />
                <span>Shift: {course.shift}</span>
              </div>
              <div>
                <strong>Skills:</strong> {course.details.basics}, {course.details.framework}, {course.details.versionControl}, {course.details.deployment}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Enroll Form */}
      <div id="enroll" className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 mt-10">
        <h2 className="text-2xl font-bold mb-6 text-blue-700 text-center">Enroll in a Course</h2>
        <form className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Your Name" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
            <input type="number" placeholder="Age" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Permanent Address" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
            <input type="text" placeholder="Temporary Address" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="tel" placeholder="Phone Number" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
            <input type="email" placeholder="Email" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Qualification" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
            <select className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition">
              {courses.map((course) => (
                <option key={course.id}>{course.title}</option>
              ))}
            </select>
          </div>
          <textarea placeholder="Your Message" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"></textarea>
          <button type="submit" className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-6 py-3 rounded-xl font-semibold w-full md:w-auto hover:scale-105 transform transition duration-300">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}



