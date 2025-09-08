import { useState } from 'react';
import { BriefcaseBusiness, Building2, DollarSign, Eye, EyeOff } from 'lucide-react';
import { useForm,Link } from '@inertiajs/react';

const RegistrationForm = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [confirmShowPassword, setConfirmShowPassword] = useState(false);

    const { data, setData, processing, errors, post, reset } = useForm({
        role: 'entrepreneur',
        name: '',
        email: '',
        password: '',
        password_confirmation: '', // ✅ Laravel expects this
        terms: false, // ✅ should be named "terms" if using Jetstream/validation
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setData(name, type === 'checkbox' ? checked : value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        post(route("register.store"), {
            onSuccess: () => {
                alert("Account Created");
                reset();
            },
        });
    };

    return (
        <div className="min-h-full bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-xl shadow-lg max-w-lg w-full">
                <div className="flex justify-center items-center flex-col">
                    <span className="bg-blue-600 text-white p-2 rounded-lg mb-2">
                        <BriefcaseBusiness size={30} />
                    </span>
                    <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
                        Create your account
                    </h1>
                </div>

                <p className="text-center text-gray-600 mb-8">
                    Join Business Nexus to connect with partners
                </p>

                <form onSubmit={handleSubmit}>
                    <p className="text-gray-700 font-bold">I am registering as a</p>
                    <div className="flex justify-start gap-3 mb-4">
                        {/* Entrepreneur Button */}
                        <button
                            type="button"
                            onClick={() => setData("role", "entrepreneur")}
                            className={`flex items-center gap-2 px-5 py-2 rounded-md border transition-all
                                ${data.role === "entrepreneur"
                                    ? "bg-blue-50 border-blue-500 text-blue-600"
                                    : "bg-white border-gray-300 text-gray-600 hover:border-blue-400"
                                }`}
                        >
                            <Building2
                                size={18}
                                className={data.role === "entrepreneur" ? "text-blue-600" : "text-gray-500"}
                            />
                            <span>Entrepreneur</span>
                        </button>

                        {/* Investor Button */}
                        <button
                            type="button"
                            onClick={() => setData("role", "investor")}
                            className={`flex items-center gap-2 px-5 py-2 rounded-md border transition-all
                                ${data.role === "investor"
                                    ? "bg-blue-50 border-blue-500 text-blue-600"
                                    : "bg-white border-gray-300 text-gray-600 hover:border-blue-400"
                                }`}
                        >
                            <DollarSign
                                size={18}
                                className={data.role === "investor" ? "text-blue-600" : "text-gray-500"}
                            />
                            <span>Investor</span>
                        </button>
                    </div>

                    {/* Full Name */}
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2" htmlFor="name">
                            Full name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={data.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                            placeholder="Enter your full name"
                        />
                        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2" htmlFor="email">
                            Email address
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={data.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                            placeholder="Enter your email"
                        />
                        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                    </div>

                    {/* Password */}
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2" htmlFor="password">
                            Password
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                name="password"
                                value={data.password}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                                placeholder="Create a password"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
                    </div>

                    {/* Confirm Password */}
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2" htmlFor="password_confirmation">
                            Confirm Password
                        </label>
                        <div className="relative">
                            <input
                                type={confirmShowPassword ? "text" : "password"}
                                id="password_confirmation"
                                name="password_confirmation"
                                value={data.password_confirmation}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                                placeholder="Confirm Password"
                            />
                            <button
                                type="button"
                                onClick={() => setConfirmShowPassword(!confirmShowPassword)}
                                className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                            >
                                {confirmShowPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                        {errors.password_confirmation && (
                            <p className="text-red-500 text-sm">{errors.password_confirmation}</p>
                        )}
                    </div>

                    {/* Terms */}
                    <div className="mb-6">
                        <label className="flex items-center">
                            <input
                                type="checkbox"
                                name="terms"
                                checked={data.terms}
                                onChange={handleChange}
                                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                            />
                            <span className="ml-2 text-gray-700">
                                I agree to the{" "}
                                <a href="#" className="text-indigo-600 hover:underline">
                                    Terms of Service
                                </a>{" "}
                                and{" "}
                                <a href="#" className="text-indigo-600 hover:underline">
                                    Privacy Policy
                                </a>
                            </span>
                        </label>
                        {errors.terms && <p className="text-red-500 text-sm">{errors.terms}</p>}
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full text-white rounded-lg bg-blue-600 py-2 hover:bg-blue-700 transition disabled:opacity-50"
                    >
                        {processing ? "Creating..." : "Create Account"}
                    </button>
                </form>

                <div className="flex items-center my-6">
                    <div className="flex-grow border-t border-gray-300"></div>
                    <span className="mx-4 text-gray-500">Or</span>
                    <div className="flex-grow border-t border-gray-300"></div>
                </div>

                <div className="text-center">
                    <p className="text-gray-600">
                        Already have an account?{" "}
                        <Link href={route('login.get')} className="text-indigo-600 font-medium hover:underline">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RegistrationForm;
