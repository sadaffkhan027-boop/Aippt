"use client";
import axios from "axios";
import { useFormik } from "formik";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

export default function LoginPage() {

  const LoginForm = useFormik({

    initialValues: {
      email: '',
      password: ''

    },

    onSubmit: async (values) => {
      try {
        const res = await axios.post('http://localhost:5000/user/authenticate', values);
        toast.success("Login Successful");
        console.log(res.data);
      } catch (err) {
        toast.error("Login Failed");
        console.log(err);
      }
    }

    });
    
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <motion.div
        className="bg-gray-800 p-8 rounded-2xl shadow-lg w-96"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.h1
          className="text-3xl font-bold mb-6 text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}

        >
          Login
        </motion.h1>

        <motion.form
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col gap-4"
          onSubmit={LoginForm.handleSubmit}
        >
          <input
            type="email"
            id="email"
            onChange={LoginForm.handleChange}
            value={LoginForm.values.email}
            placeholder="Email"
            className="p-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none"
            required
          />
          <input
            type="password"
            id="password"
            onChange={LoginForm.handleChange}
            value={LoginForm.values.password}
            placeholder="Password"
            className="p-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none"
            required
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold"
          >
            Sign In
          </motion.button>
        </motion.form>
      </motion.div>
    </div>
  );
}