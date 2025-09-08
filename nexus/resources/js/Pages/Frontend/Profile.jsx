import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Eye, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { usePage, Link } from '@inertiajs/react';

const EditIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-edit">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.378 2.378a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.378-9.378z" />
    </svg>
);

// Main App component
const Profile = () => {
    const { auth } = usePage().props;
    const user = auth.user;

    
    const nameParts = user.name?.trim().split(" ") ?? [];
    const firstName = nameParts[0] ?? "";
    const lastName = nameParts.slice(1).join(" ") || "";
    const firstInitial = firstName.charAt(0).toUpperCase();
    const lastInitial = lastName.charAt(0).toUpperCase();
    
    return (
        <AdminLayout>
            <div className="flex justify-center items-start min-h-screen bg-gray-100 p-4 font-sans">
                <div className="w-full max-w-5xl bg-white shadow-lg rounded-2xl p-6 md:p-10 space-y-8">
                    {/* Header Section */}
                    <div className="flex flex-col md:flex-row items-center justify-between pb-6 border-b border-gray-200">
                        <div className="flex items-center space-x-4">
                            <img src={`https://placehold.co/80x80/284b63/FFFFFF?text=${firstInitial}${lastInitial}`} alt="Profile" className="w-20 h-20 rounded-full border-4 border-white shadow-md" />
                            <div>
                                <h1 className="text-2xl font-bold text-gray-800">{user.name}</h1>
                                <p className="text-sm text-gray-500 capitalize">{user.role}</p>
                                <p className="text-sm text-gray-500">Arizona, United States.</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4 mt-4 md:mt-0">
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 transition-colors cursor-pointer">
                                <Facebook />
                            </div>
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 transition-colors cursor-pointer">
                                <Twitter />
                            </div>
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 transition-colors cursor-pointer">
                                <Linkedin />
                            </div>
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 transition-colors cursor-pointer">
                                <Instagram />
                            </div>
                            <button className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-full shadow-sm hover:bg-gray-50 transition-colors">
                                <EditIcon />
                                <span>Edit</span>
                            </button>
                        </div>
                    </div>

                    {/* Personal Information Section */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-gray-800">Personal Information</h2>
                            <button className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-full shadow-sm hover:bg-gray-50 transition-colors">
                                <EditIcon />
                                <span>Edit</span>
                            </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6 text-sm text-gray-600">
                            <div className="space-y-1">
                                <p className="text-xs text-gray-400">First Name</p>
                                <p className="font-medium text-gray-700">{firstName}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-xs text-gray-400">Last Name</p>
                                <p className="font-medium text-gray-700">{lastName}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-xs text-gray-400">Email address</p>
                                <p className="font-medium text-gray-700">{user.email}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-xs text-gray-400">Phone</p>
                                <p className="font-medium text-gray-700">+92 363 398 46</p>
                            </div>
                            <div className="col-span-1 sm:col-span-2 space-y-1">
                                <p className="text-xs text-gray-400">Bio</p>
                                <p className="font-medium text-gray-700 capitalize">{user.role}</p>
                            </div>
                        </div>
                    </div>

                    {/* Address Section */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-gray-800">Address</h2>
                            <button className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-full shadow-sm hover:bg-gray-50 transition-colors">
                                <EditIcon />
                                <span>Edit</span>
                            </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6 text-sm text-gray-600">
                            <div className="space-y-1">
                                <p className="text-xs text-gray-400">Country</p>
                                <p className="font-medium text-gray-700">Pakistan</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-xs text-gray-400">City/State</p>
                                <p className="font-medium text-gray-700">Karachi, Pakistan.</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-xs text-gray-400">Postal Code</p>
                                <p className="font-medium text-gray-700">2489</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Profile;
