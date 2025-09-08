// Topbar.jsx
import React from 'react';
import { LayoutDashboard, Menu, X, Settings, MessageSquare, Bell, User, LogOut, Briefcase } from 'lucide-react';
import {
    Popover,
    PopoverButton,
    PopoverPanel,
    Transition,
} from "@headlessui/react";
import { Head, Link, usePage } from '@inertiajs/react';


export default function Topbar({ isMenuOpen, setIsMenuOpen, toggleMenu }) {
    const { auth } = usePage().props;
    const user = auth.user;

    const nameParts = user.name?.trim().split(" ") ?? [];
    const firstName = nameParts[0] ?? "";
    const lastName = nameParts.slice(1).join(" ") || "";
    const firstInitial = firstName.charAt(0).toUpperCase();
    const lastInitial = lastName.charAt(0).toUpperCase();

    const profileLinks = [
        { name: "Profile", icon: <User />, link: route('profile') },
        { name: "Setting", icon: <Settings />, link: route('settings') },
        { name: "Logout", icon: <LogOut />, link: route('logout.user') },
    ];

    const NavItem = ({ icon, label }) => {
        return (
            <div className="flex items-center space-x-2">
                {icon}
                <span className="hidden md:block text-sm">{label}</span>
            </div>
        );
    };

    return (
        <div className="flex items-center justify-between h-20 px-5 py-4 bg-white shadow-md font-sans">
            {/* Left side: Logo */}
            <div className="flex items-center">
                <div className="relative z-50 md:hidden">
                    <button onClick={toggleMenu} className="text-gray-700 focus:outline-none p-1">
                        {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                    </button>
                </div>
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600 text-white shadow-md">
                    <Briefcase className="w-6 h-6" />
                </div>
                <span className="ml-2 text-lg font-bold md:text-2xl text-gray-800">Business Nexus</span>
            </div>

            {/* Right side: Navigation and user profile */}
            <div className="flex items-center space-x-8">
                <div className="hidden md:flex items-center space-x-8 text-gray-600">
                    <NavItem icon={<MessageSquare />} label="Messages" />
                    <NavItem icon={<Bell />} label="Notifications" />
                </div>

                {/* User Profile Info */}
                <Popover className=" relative flex justify-start items-center mt-4 md:mt-0 md:pl-6 md:border-l border-gray-200">
                    <PopoverButton className="flex items-center gap-2 px-2 py-1 rounded-full focus:outline-none focus:ring-2 focus:ring-white transition">
                        <div className="relative flex items-center justify-center w-10 h-10 font-semibold text-white uppercase rounded-full bg-gray-700">
                            {user?.avatar ? (
                                <img
                                    src={user.avatar}
                                    alt="profile"
                                    className="w-10 h-10 rounded-full border border-gray-200"
                                />
                            ) : (
                                <span>{firstInitial}{lastInitial}</span>
                            )}
                            <div className="absolute bottom-0 right-0 w-3 h-3 border-2 border-white rounded-full bg-emerald-500"></div>
                        </div>

                        <span className="text-sm text-start text-gray-700">{user.name}</span>
                    </PopoverButton>

                    <Transition
                        enter="transition ease-out duration-200"
                        enterFrom="opacity-0 translate-y-1"
                        enterTo="opacity-100 translate-y-0"
                        leave="transition ease-in duration-150"
                        leaveFrom="opacity-100 translate-y-0"
                        leaveTo="opacity-0 translate-y-1"
                    >
                        <PopoverPanel
                            anchor="bottom start"
                            className="flex flex-col bg-white"
                        >
                            {profileLinks.map((item, idx) => (
                                <Link
                                    key={idx}
                                    href={item.link}
                                    className="w-52 mx-1 px-4 py-2 text-sm text-gray-700 hover:bg-gray-300 transition flex items-center gap-2"
                                >
                                    {item.icon}
                                    <span>{item.name}</span>
                                </Link>
                            ))}
                        </PopoverPanel>
                    </Transition>
                </Popover>
            </div>
        </div>
    );
}