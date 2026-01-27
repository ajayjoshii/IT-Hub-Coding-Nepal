// import { FaLaptopCode, FaUsers, FaRocket, FaAward } from "react-icons/fa";

// export default function About() {
//   return (
//     <div className="px-6 py-14 max-w-6xl mx-auto space-y-14">

//       {/* Heading */}
//       <div className="text-center space-y-4 animate-fade-in-up">
//         <h1 className="text-4xl md:text-5xl font-bold text-blue-700">
//           About Coding Nepal
//         </h1>
//         <p className="text-gray-600 text-lg max-w-3xl mx-auto">
//           Empowering the next generation of IT professionals in Nepal
//         </p>
//       </div>

//       {/* About Content */}
//       <div className="max-w-4xl mx-auto text-gray-700 text-lg leading-relaxed space-y-6 animate-fade-in-up">
//         <p className="text-justify">
//           <span className="font-semibold text-blue-700">Coding  Nepal</span> is a
//           leading IT training institute based in Kathmandu, Nepal. We specialize
//           in delivering industry-focused education in web development, mobile
//           app development, data science, and cybersecurity.
//         </p>

//         <p className="text-justify">
//           Our mission is to bridge the gap between academic learning and
//           real-world IT careers by providing hands-on training, live projects,
//           and mentorship from experienced professionals.
//         </p>

//         <p className="text-justify">
//           At Nepal IT Hub, we believe learning should be practical, engaging, and
//           career-driven. Our programs are designed to help students and
//           professionals confidently step into the global tech industry.
//         </p>
//       </div>

//       {/* Mission & Vision */}
//       <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
//         <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition animate-fade-in-up align-justify">
//           <h2 className="text-2xl font-bold text-blue-700 mb-3">Our Mission</h2>
//           <p className="text-gray-700 text-justify">
//             To provide high-quality, affordable IT education that equips learners
//             with real-world skills, confidence, and career opportunities in the
//             tech industry.
//           </p>
//         </div>

//         <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition animate-fade-in-up">
//           <h2 className="text-2xl font-bold text-blue-700 mb-3">Our Vision</h2>
//           <p className="text-gray-700 text-justify">
//             To become Nepal’s most trusted IT training hub, producing skilled
//             professionals who contribute to innovation and digital growth
//             globally.
//           </p>
//         </div>
//       </div>

//       {/* Why Choose Us */}
//       <div className="space-y-8">
//         <h2 className="text-3xl font-bold text-center text-gray-800 animate-fade-in-up">
//           Why Choose Coding Nepal?
//         </h2>

//         <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
//           {[
//             {
//               icon: <FaLaptopCode />,
//               title: "Hands-on Learning",
//               desc: "Practical training with real-world projects and tools.",
//             },
//             {
//               icon: <FaUsers />,
//               title: "Expert Mentors",
//               desc: "Learn from experienced industry professionals.",
//             },
//             {
//               icon: <FaRocket />,
//               title: "Career Focused",
//               desc: "Job-ready skills, interview prep, and career guidance.",
//             },
//             {
//               icon: <FaAward />,
//               title: "Certification",
//               desc: "Recognized certification after course completion.",
//             },
//           ].map((item, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl
//                          transform hover:-translate-y-2 transition-all duration-300
//                          text-center animate-fade-in-up"
//             >
//               <div className="text-4xl text-blue-600 mb-4 flex justify-center">
//                 {item.icon}
//               </div>
//               <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
//               <p className="text-gray-600 text-sm">{item.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//     </div>
//   );
// }


import { FaLaptopCode, FaUsers, FaRocket, FaAward } from "react-icons/fa";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="px-6 py-14 max-w-6xl mx-auto space-y-14">

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-blue-700">
          About Coding Nepal
        </h1>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto">
          Empowering the next generation of IT professionals in Nepal
        </p>
      </motion.div>

      {/* About Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="max-w-4xl mx-auto text-gray-700 text-lg leading-relaxed space-y-6"
      >
        <p className="text-justify">
          <span className="font-semibold text-blue-700">Coding Nepal</span> is a
          leading IT training institute based in Kathmandu, Nepal. We specialize
          in delivering industry-focused education in web development, mobile
          app development, data science, and cybersecurity.
        </p>

        <p className="text-justify">
          Our mission is to bridge the gap between academic learning and
          real-world IT careers by providing hands-on training, live projects,
          and mentorship from experienced professionals.
        </p>

        <p className="text-justify">
          At Nepal IT Hub, we believe learning should be practical, engaging, and
          career-driven. Our programs are designed to help students and
          professionals confidently step into the global tech industry.
        </p>
      </motion.div>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition"
        >
          <h2 className="text-2xl font-bold text-blue-700 mb-3">
            Our Mission
          </h2>
          <p className="text-gray-700 text-justify">
            To provide high-quality, affordable IT education that equips learners
            with real-world skills, confidence, and career opportunities in the
            tech industry.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition"
        >
          <h2 className="text-2xl font-bold text-blue-700 mb-3">
            Our Vision
          </h2>
          <p className="text-gray-700 text-justify">
            To become Nepal’s most trusted IT training hub, producing skilled
            professionals who contribute to innovation and digital growth
            globally.
          </p>
        </motion.div>
      </div>

      {/* Why Choose Us */}
      <div className="space-y-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-center text-gray-800"
        >
          Why Choose Coding Nepal?
        </motion.h2>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto"
        >
          {[
            {
              icon: <FaLaptopCode />,
              title: "Hands-on Learning",
              desc: "Practical training with real-world projects and tools.",
            },
            {
              icon: <FaUsers />,
              title: "Expert Mentors",
              desc: "Learn from experienced industry professionals.",
            },
            {
              icon: <FaRocket />,
              title: "Career Focused",
              desc: "Job-ready skills, interview prep, and career guidance.",
            },
            {
              icon: <FaAward />,
              title: "Certification",
              desc: "Recognized certification after course completion.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl
                         transform hover:-translate-y-2 transition-all duration-300
                         text-center"
            >
              <div className="text-4xl text-blue-600 mb-4 flex justify-center">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

    </div>
  );
}
