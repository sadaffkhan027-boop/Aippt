'use client';
import { useFormik } from 'formik'
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import * as Yup from 'yup';
import api from "../../api/axiosInstance";
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const signupSchema = Yup.object().shape({
    name: Yup.string().required('Name required').min(3, 'Too short!'),
    email: Yup.string().required('Email required').email('Invalid Email'),
    password: Yup.string().required('Password is required')
        .matches(/[A-Z]/, 'Uppercase letter required')
        .matches(/[a-z]/, 'Lowercase letter required')
        .matches(/[0-9]/, 'Number required')
        .matches(/[_.@#/]/, 'Special character required')
        .min(8, 'Too short'),
    confirmPassword: Yup.string().required('Confirm password is required')
        .oneOf([Yup.ref('password'), null], 'Passwords must match')
});

const Signup = () => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const signupForm = useFormik({
        initialValues: {
            name: '',
            email: '',
            password: '',
            confirmPassword: ''
        },
        onSubmit: async (values) => {
            try {
                setLoading(true);
                const res = await api.post('/api/users/add', values);
                if (res.status === 200 || res.status === 201) {
                    toast.success('Signup Successful! Please login.');
                    router.push('/Loginpage');
                }
            } catch (err) {
                toast.error(err.response?.data?.message || 'Signup Failed');
                console.log(err);
            } finally {
                setLoading(false);
            }
        },
        validationSchema: signupSchema
    });

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0a0a1a] relative overflow-hidden py-12 px-4">
            {/* Background Blobs */}
            <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="w-full max-w-xl relative z-10"
            >
                <div className="bg-[#12122a]/80 backdrop-blur-xl border border-white/10 p-8 sm:p-12 rounded-[2.5rem] shadow-2xl">
                    <div className="text-center mb-10">
                        <motion.h1
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-4xl font-extrabold text-white mb-3 tracking-tight"
                        >
                            Create <span className="text-blue-500">Account</span>
                        </motion.h1>
                        <p className="text-gray-400">Join us and start building stunning presentations</p>
                    </div>

                    <form onSubmit={signupForm.handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300 ml-1">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    placeholder="John Doe"
                                    onChange={signupForm.handleChange}
                                    onBlur={signupForm.handleBlur}
                                    value={signupForm.values.name}
                                    className={`w-full px-4 py-3 bg-[#0a0a1a]/50 border rounded-xl outline-none transition-all text-white placeholder-gray-600 ${
                                        signupForm.errors.name && signupForm.touched.name ? 'border-red-500/50 focus:ring-red-500/20' : 'border-white/10 focus:ring-blue-500/50 focus:border-blue-500'
                                    }`}
                                />
                                {signupForm.errors.name && signupForm.touched.name && (
                                    <p className="text-xs text-red-500 ml-1 mt-1">{signupForm.errors.name}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300 ml-1">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="john@example.com"
                                    onChange={signupForm.handleChange}
                                    onBlur={signupForm.handleBlur}
                                    value={signupForm.values.email}
                                    className={`w-full px-4 py-3 bg-[#0a0a1a]/50 border rounded-xl outline-none transition-all text-white placeholder-gray-600 ${
                                        signupForm.errors.email && signupForm.touched.email ? 'border-red-500/50 focus:ring-red-500/20' : 'border-white/10 focus:ring-blue-500/50 focus:border-blue-500'
                                    }`}
                                />
                                {signupForm.errors.email && signupForm.touched.email && (
                                    <p className="text-xs text-red-500 ml-1 mt-1">{signupForm.errors.email}</p>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300 ml-1">Password</label>
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    placeholder="••••••••"
                                    onChange={signupForm.handleChange}
                                    onBlur={signupForm.handleBlur}
                                    value={signupForm.values.password}
                                    className={`w-full px-4 py-3 bg-[#0a0a1a]/50 border rounded-xl outline-none transition-all text-white placeholder-gray-600 ${
                                        signupForm.errors.password && signupForm.touched.password ? 'border-red-500/50 focus:ring-red-500/20' : 'border-white/10 focus:ring-blue-500/50 focus:border-blue-500'
                                    }`}
                                />
                                {signupForm.errors.password && signupForm.touched.password && (
                                    <p className="text-xs text-red-500 ml-1 mt-1">{signupForm.errors.password}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300 ml-1">Confirm Password</label>
                                <input
                                    type="password"
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    placeholder="••••••••"
                                    onChange={signupForm.handleChange}
                                    onBlur={signupForm.handleBlur}
                                    value={signupForm.values.confirmPassword}
                                    className={`w-full px-4 py-3 bg-[#0a0a1a]/50 border rounded-xl outline-none transition-all text-white placeholder-gray-600 ${
                                        signupForm.errors.confirmPassword && signupForm.touched.confirmPassword ? 'border-red-500/50 focus:ring-red-500/20' : 'border-white/10 focus:ring-blue-500/50 focus:border-blue-500'
                                    }`}
                                />
                                {signupForm.errors.confirmPassword && signupForm.touched.confirmPassword && (
                                    <p className="text-xs text-red-500 ml-1 mt-1">{signupForm.errors.confirmPassword}</p>
                                )}
                            </div>
                        </div>

                        <div className="flex items-center space-x-3 pt-2">
                            <input
                                type="checkbox"
                                id="terms"
                                required
                                className="w-5 h-5 rounded border-white/10 bg-[#0a0a1a]/50 text-blue-600 focus:ring-offset-[#12122a]"
                            />
                            <label htmlFor="terms" className="text-sm text-gray-400">
                                I agree to the <a href="#" className="text-blue-400 hover:underline">Terms & Conditions</a>
                            </label>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            disabled={loading}
                            type="submit"
                            className="w-full py-4 mt-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/20 transition-all disabled:opacity-50 relative"
                        >
                            <AnimatePresence mode="wait">
                                {loading ? (
                                    <motion.div
                                        key="loading"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="flex items-center justify-center"
                                    >
                                        <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        Creating Account...
                                    </motion.div>
                                ) : (
                                    <motion.span
                                        key="text"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                    >
                                        Sign Up
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </motion.button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-white/5 text-center">
                        <p className="text-gray-400">
                            Already have an account?{" "}
                            <Link href="/Loginpage" className="text-blue-400 font-bold hover:text-blue-300 transition-colors">
                                Sign In
                            </Link>
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

export default Signup;