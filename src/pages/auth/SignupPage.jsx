import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { signupUser } from '../../store/slices/authSlice';
import logo from '../../assets/logoshort.png';
import { z } from 'zod'; // 1. Import Zod

// 2. Define the validation schema
const signupSchema = z.object({
    name: z.string().min(3, { message: "Name must be at least 3 characters long." }),
    email: z.string().email({ message: "Invalid email address." }),
    password: z.string().min(8, { message: "Password must be at least 8 characters long." }),
    role: z.enum(['student', 'tutor']),
});


const SignupPage = () => {
    // Use a single state object for the form data
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'student',
    });
    const [errors, setErrors] = useState({}); // State to hold validation errors
    
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user, status, error: apiError } = useSelector((state) => state.auth);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setErrors({}); // Clear previous errors

        // 3. Validate the form data against the schema
        const validationResult = signupSchema.safeParse(formData);

        if (!validationResult.success) {
            // If validation fails, format errors and update state
            const formattedErrors = validationResult.error.format();
            const newErrors = {};
            for (const key in formattedErrors) {
                if (key !== '_errors' && formattedErrors[key]) {
                    newErrors[key] = formattedErrors[key]._errors[0];
                }
            }
            setErrors(newErrors);
            return; // Stop the submission
        }
        
        // If validation succeeds, dispatch the signup action
        dispatch(signupUser(formData));
    };

    useEffect(() => {
        if (user) {
            navigate('/dashboard');
        }
    }, [user, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-black/93 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-gray-900 p-10 rounded-xl shadow-2xl shadow-yellow-500/10">
                <div>
                    <img className="mx-auto h-16 w-auto" src={logo} alt="AspireSetGO" />
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-white">Create your new account</h2>
                </div>
                <form className="mt-8 space-y-4" onSubmit={handleSubmit} noValidate>
                    <div>
                        <label htmlFor="name" className="sr-only">Full Name</label>
                        <input id="name" name="name" type="text" required value={formData.name} onChange={handleInputChange} placeholder="Full Name" className="appearance-none rounded-lg relative block w-full px-3 py-3 bg-gray-800 border border-gray-700 placeholder-gray-500 text-white focus:outline-none focus:ring-[#D4AF37] focus:border-[#D4AF37] sm:text-sm" />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                        <label htmlFor="email-address" className="sr-only">Email address</label>
                        <input id="email-address" name="email" type="email" required value={formData.email} onChange={handleInputChange} placeholder="Email address" className="appearance-none rounded-lg relative block w-full px-3 py-3 bg-gray-800 border border-gray-700 placeholder-gray-500 text-white focus:outline-none focus:ring-[#D4AF37] focus:border-[#D4AF37] sm:text-sm" />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                    <div>
                        <label htmlFor="password" className="sr-only">Password</label>
                        <input id="password" name="password" type="password" required value={formData.password} onChange={handleInputChange} placeholder="Password" className="appearance-none rounded-lg relative block w-full px-3 py-3 bg-gray-800 border border-gray-700 placeholder-gray-500 text-white focus:outline-none focus:ring-[#D4AF37] focus:border-[#D4AF37] sm:text-sm" />
                        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                    </div>
                    <div>
                        <label htmlFor="role" className="text-sm font-medium text-gray-400">I am a:</label>
                        <select id="role" name="role" value={formData.role} onChange={handleInputChange} className="mt-1 appearance-none rounded-lg relative block w-full px-3 py-3 bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-[#D4AF37] focus:border-[#D4AF37] sm:text-sm">
                            <option value="student">Student</option>
                            <option value="tutor">Tutor</option>
                        </select>
                    </div>
                    <button type="submit" disabled={status === 'loading'} className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-black bg-[#D4AF37] hover:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D4AF37] focus:ring-offset-gray-900 disabled:bg-gray-600">
                        {status === 'loading' ? 'Creating Account...' : 'Sign up'}
                    </button>
                    {apiError && <p className="text-red-500 text-center text-sm mt-2">{apiError}</p>}
                </form>
                <p className="mt-2 text-center text-sm text-gray-400">Already have an account? <Link to="/login" className="font-medium text-[#D4AF37] hover:text-yellow-500">Sign in</Link></p>
            </div>
        </div>
    );
};

export default SignupPage;