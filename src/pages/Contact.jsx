// import { useState } from "react";
// import { toast, ToastContainer } from "react-toastify";
// import 'react-toastify/dist/ReactToastify.css';

// export default function Contact() {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     phone: "",
//     message: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const { fullName, email, phone, message } = formData;

//     // Simple validation
//     if (!fullName || !email || !phone || !message) {
//       toast.error("Please fill in all the fields.");
//       return;
//     }

//     // Simulate successful submission
//     toast.success("Application submitted successfully!");
//     // Clear the form
//     setFormData({
//       fullName: "",
//       email: "",
//       phone: "",
//       message: "",
//     });
//   };

//   return (
//     <div className="px-6 py-10 max-w-2xl mx-auto">
//       <ToastContainer />
//       <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">Contact Us</h1>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <input
//           type="text"
//           name="fullName"
//           value={formData.fullName}
//           onChange={handleChange}
//           placeholder="Full Name"
//           className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//         />
//         <input
//           type="email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//           placeholder="Email ID"
//           className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//         />
//         <input
//           type="tel"
//           name="phone"
//           value={formData.phone}
//           onChange={handleChange}
//           placeholder="Phone Number"
//           className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//         />
//         <textarea
//           name="message"
//           value={formData.message}
//           onChange={handleChange}
//           placeholder="Why do you want to join us?"
//           className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//         ></textarea>
//         <button
//           type="submit"
//           className="bg-blue-700 text-white px-6 py-3 rounded-xl hover:bg-blue-800 transition transform hover:scale-105"
//         >
//           Submit Application
//         </button>
//       </form>
//     </div>
//   );
// }


import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { motion } from "framer-motion";
import "react-toastify/dist/ReactToastify.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { fullName, email, phone, message } = formData;

    if (!fullName || !email || !phone || !message) {
      toast.error("Please fill in all the fields.");
      return;
    }

    toast.success("Application submitted successfully!");
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="px-6 py-10 max-w-2xl mx-auto"
    >
      <ToastContainer />

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="text-3xl font-bold text-center mb-6 text-blue-700"
      >
        Contact Us
      </motion.h1>

      <motion.form
        onSubmit={handleSubmit}
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.12 },
          },
        }}
        className="space-y-4"
      >
        {[
          {
            type: "text",
            name: "fullName",
            placeholder: "Full Name",
            value: formData.fullName,
          },
          {
            type: "email",
            name: "email",
            placeholder: "Email ID",
            value: formData.email,
          },
          {
            type: "tel",
            name: "phone",
            placeholder: "Phone Number",
            value: formData.phone,
          },
        ].map((field, index) => (
          <motion.input
            key={index}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.4 }}
            type={field.type}
            name={field.name}
            value={field.value}
            onChange={handleChange}
            placeholder={field.placeholder}
            className="w-full p-3 border border-gray-300 rounded-xl
                       focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        ))}

        <motion.textarea
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.4 }}
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Why do you want to join us?"
          className="w-full p-3 border border-gray-300 rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        />

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="bg-blue-700 text-white px-6 py-3 rounded-xl
                     hover:bg-blue-800 transition transform"
        >
          Submit Application
        </motion.button>
      </motion.form>
    </motion.div>
  );
}
