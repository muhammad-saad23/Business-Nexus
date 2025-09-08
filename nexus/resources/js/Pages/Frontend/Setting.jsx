// import { Settings } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, usePage } from '@inertiajs/react';
import React, { useState } from 'react';


const Setting = () => {
    const [activeTab, setActiveTab] = useState('Profile');
    const [isTwoFactorEnabled, setIsTwoFactorEnabled] = useState(false);

    const { auth } = usePage().props;
    const user = auth.user;


    const nameParts = user.name?.trim().split(" ") ?? [];
    const firstName = nameParts[0] ?? "";
    const lastName = nameParts.slice(1).join(" ") || "";
    const firstInitial = firstName.charAt(0).toUpperCase();
    const lastInitial = lastName.charAt(0).toUpperCase();

    const renderContent = () => {
        switch (activeTab) {
            case 'Profile':
                return (
                    <div className="p-5 space-y-8">
                        <h2 className="text-xl font-semibold text-gray-800">Profile Settings</h2>
                        <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
                            <div className="flex flex-col items-center">
                                <img
                                    className="w-24 h-24 rounded-full object-cover"
                                    src={`https://placehold.co/96x96/284b63/FFFFFF?text=${firstInitial}${lastInitial}`}
                                    alt="Profile Photo"
                                />
                                <button className="mt-2 text-sm text-blue-500 font-medium hover:text-blue-600">
                                    Change Photo
                                </button>
                                <p className="text-xs text-gray-500 mt-1">JPG, GIF or PNG. Max size of 800K</p>
                            </div>
                            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                                <div className="flex flex-col">
                                    <label htmlFor="fullName" className="text-sm font-medium text-gray-700">Full Name</label>
                                    <input
                                        type="text"
                                        id="fullName"
                                        defaultValue={user.name}
                                        className="mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="flex flex-col">
                                    <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        defaultValue={user.email}
                                        className="mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="flex flex-col">
                                    <label htmlFor="role" className="text-sm font-medium text-gray-700">Role</label>
                                    <input
                                        type="text"
                                        id="role"
                                        defaultValue={user.role}
                                        className="mt-1 capitalize p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="flex flex-col">
                                    <label htmlFor="location" className="text-sm font-medium text-gray-700">Location</label>
                                    <input
                                        type="text"
                                        id="location"
                                        defaultValue="Pakistan, Karachi"
                                        className="mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="col-span-1 md:col-span-2 flex flex-col">
                                    <label htmlFor="bio" className="text-sm font-medium text-gray-700">Bio</label>
                                    <textarea
                                        id="bio"
                                        rows="3"
                                        defaultValue="Serial entrepreneur with 10+ years of experience in SaaS and fintech."
                                        className="mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                                    ></textarea>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-end space-x-4 pt-4 border-t border-gray-200">
                            <button className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50">
                                Cancel
                            </button>
                            <button className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                                Save Changes
                            </button>
                        </div>

                        {/* Security Settings Section */}
                        <div className="space-y-6 pt-8 border-t border-gray-200">
                            <h2 className="text-xl font-semibold text-gray-800">Security Settings</h2>
                            <div className="space-y-4">
                                <div className="flex flex-col">
                                    <label className="text-lg font-medium text-gray-700">Two-Factor Authentication</label>
                                    <p className="text-sm text-gray-500">Add an extra layer of security to your account</p>
                                    <div className="flex items-center justify-between mt-2">
                                        <span className={`text-sm font-medium ${isTwoFactorEnabled ? 'text-green-600' : 'text-red-600'}`}>
                                            {isTwoFactorEnabled ? 'Enabled' : 'Not Enabled'}
                                        </span>
                                        <button
                                            onClick={() => setIsTwoFactorEnabled(!isTwoFactorEnabled)}
                                            className="px-4 py-2 text-sm font-medium rounded-md"
                                            style={{
                                                backgroundColor: isTwoFactorEnabled ? '#EF4444' : '#E5E7EB',
                                                color: isTwoFactorEnabled ? 'white' : 'gray',
                                            }}
                                        >
                                            {isTwoFactorEnabled ? 'Disable' : 'Enable'}
                                        </button>
                                    </div>
                                </div>
                                <div className="flex flex-col">
                                    <label className="text-lg font-medium text-gray-700">Change Password</label>
                                    <div className="space-y-4 mt-2">
                                        <div className="flex flex-col">
                                            <label htmlFor="currentPassword" className="text-sm font-medium text-gray-700">Current Password</label>
                                            <input
                                                type="password"
                                                id="currentPassword"
                                                className="mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
                                        <div className="flex flex-col">
                                            <label htmlFor="newPassword" className="text-sm font-medium text-gray-700">New Password</label>
                                            <input
                                                type="password"
                                                id="newPassword"
                                                className="mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
                                        <div className="flex flex-col">
                                            <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">Confirm New Password</label>
                                            <input
                                                type="password"
                                                id="confirmPassword"
                                                className="mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex justify-end pt-4 border-t border-gray-200">
                                <button className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                                    Update Password
                                </button>
                            </div>
                        </div>
                    </div>
                );
            default:
                return (
                    <div className="p-8">
                        <h2 className="text-xl font-semibold text-gray-800">{activeTab}</h2>
                        <p className="mt-4 text-gray-600">Content for {activeTab} section will be here.</p>
                    </div>
                );
        }
    };

    const navItems = ['Profile', 'Security', 'Notifications', 'Language', 'Appearance', 'Billing'];

    return (
        <AdminLayout>
            <Head title='Settings' />
            <div className="bg-gray-100 min-h-screen font-sans antialiased p-4">
                <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-xl overflow-hidden">
                    <div className="p-6">
                        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
                        <p className="mt-1 text-gray-600">Manage your account preferences and settings</p>
                    </div>
                    <div className="flex flex-col md:flex-row border-t border-gray-200">
                        <div className="w-full md:w-1/4 p-6 border-r border-gray-200">
                            <nav className="space-y-2">
                                {navItems.map((item) => (
                                    <button
                                        key={item}
                                        onClick={() => setActiveTab(item)}
                                        className={`flex items-center w-full px-4 py-2 rounded-md text-left transition-colors duration-200
                    ${activeTab === item
                                                ? 'bg-blue-50 text-blue-700 font-semibold'
                                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                                            }`}
                                    >
                                        <span className="mr-3">
                                            {/* Placeholder icons. In a real app, you'd use a proper icon library. */}
                                            {item === 'Profile' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>}
                                            {item === 'Security' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 5.04M12 17.5l-4-4"></path></svg>}
                                            {item === 'Notifications' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>}
                                            {item === 'Language' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.06 6.06L3 18m2.12-1.28L18 3m-4.62 10.96a5 5 0 11-7.07-7.07 5 5 0 017.07 7.07z"></path></svg>}
                                            {item === 'Appearance' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 21h7a2 2 0 002-2V9a2 2 0 00-2-2h-7a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>}
                                            {item === 'Billing' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h10M7 7h10"></path></svg>}
                                        </span>
                                        {item}
                                    </button>
                                ))}
                            </nav>
                        </div>
                        <div className="flex-1 p-6">
                            {renderContent()}
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Setting;
