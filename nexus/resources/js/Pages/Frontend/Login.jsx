import { useState } from 'react';
import { BriefcaseBusiness, Building2, DollarSign,ShieldAlert,Eye,EyeOff } from 'lucide-react';
import { useForm, Link, usePage, Head } from '@inertiajs/react';

const Login = () => {
    const [selected, setSelected] = useState("entrepreneur");
    const [showPassword, setShowPassword] = useState(false);

    const { flash = {} } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        role: "entrepreneur",
        email: "",
        password: "",
        remember: false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        post(route("login.store"), {
            onSuccess: () => {
                console.log("Logged in successfully ✅");
            },
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-xl shadow-lg max-w-lg w-full">
                <div className="flex justify-center items-center flex-col">
                    <span className="bg-blue-600 text-white p-2 rounded-lg mb-6">
                        <BriefcaseBusiness size={30} />
                    </span>
                    <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
                        Login to your account
                    </h1>
                </div>

                <p className="text-center text-gray-600 mb-8">
                    Connect with investors and entrepreneurs
                </p>
                
                {/* alert */}
                {(flash.message || flash.error) && (
                    <div
                        className={`flex justify-center items-center text-white text-lg font-bold px-4 py-4 mb-3 rounded ${flash.message ? 'bg-blue-500' : 'bg-red-500'
                            }`}
                        role="alert"
                    >
                            <ShieldAlert />

                        <p className='pl-2'>{flash.message || flash.error}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="flex justify-start gap-3 mb-6">
                        <button
                            type="button"
                            onClick={() => {
                                setSelected("entrepreneur");
                                setData("role", "entrepreneur");
                            }}
                            className={`flex items-center gap-2 px-5 py-2 rounded-md border transition-all 
                                ${selected === "entrepreneur"
                                    ? "bg-blue-50 border-blue-500 text-blue-600"
                                    : "bg-white border-gray-300 text-gray-600 hover:border-blue-400"
                                }`}
                        >
                            <Building2
                                size={18}
                                className={`${selected === "entrepreneur" ? "text-blue-600" : "text-gray-500"}`}
                            />
                            <span>Entrepreneur</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setSelected("investor");
                                setData("role", "investor");
                            }}
                            className={`flex items-center gap-2 px-5 py-2 rounded-md border transition-all 
                                ${selected === "investor"
                                    ? "bg-blue-50 border-blue-500 text-blue-600"
                                    : "bg-white border-gray-300 text-gray-600 hover:border-blue-400"
                                }`}
                        >
                            <DollarSign
                                size={18}
                                className={`${selected === "investor" ? "text-blue-600" : "text-gray-500"}`}
                            />
                            <span>Investor</span>
                        </button>
                    </div>

                    {/* Email */}
                    <div className="mb-6">
                        <label className="block text-gray-700 mb-2" htmlFor="email">
                            Email address
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={data.email}
                            onChange={(e) => setData("email", e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                            placeholder="Enter your email"
                            required
                        />
                        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                    </div>

                    {/* Password */}
                    <div className="mb-6">
                        <label className="block text-gray-700 mb-2" htmlFor="password">
                            Password
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                name="password"
                                value={data.password}
                                onChange={(e) => setData("password", e.target.value)}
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

                    {/* Remember me */}
                    <div className="mb-6 flex items-center">
                        <input
                            type="checkbox"
                            id="remember"
                            name="remember"
                            checked={data.remember}
                            onChange={(e) => setData("remember", e.target.checked)}
                            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                        />
                        <label htmlFor="remember" className="ml-2 text-gray-700">
                            Remember me
                        </label>
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full text-white rounded-lg bg-blue-600 py-2 hover:bg-blue-700 transition disabled:opacity-50"
                    >
                        {processing ? "Logging in..." : "Login"}
                    </button>
                </form>

                <div className="flex items-center my-6">
                    <div className="flex-grow border-t border-gray-300"></div>
                    <span className="mx-4 text-gray-500">Or</span>
                    <div className="flex-grow border-t border-gray-300"></div>
                </div>

                <div className="text-center">
                    <p className="text-gray-600">
                        Don’t have an account?{" "}
                        <Link href={route("register.get")} className="text-indigo-600 font-medium hover:underline">
                            Sign up
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
