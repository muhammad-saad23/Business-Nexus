import React, { useState } from 'react';
import {
  LayoutDashboard,
  Briefcase,
  DollarSign,
  MessageSquare,
  Bell,
  FileText,
  Settings,
  HelpCircle,
  Menu,
  X,
  Video,
  CreditCard 
} from 'lucide-react';
import { usePage,Link } from '@inertiajs/react';


// Main Sidebar component
export default function Sidebar({isMenuOpen,setIsMenuOpen,toggleMenu}) {  
  const navItems = [
    { name: 'Dashboard', link:route("home"), icon: <LayoutDashboard className="w-5 h-5" />, active: route().current('home') },
    { name: 'Meetings', link:route("meeting.get"), icon: <Bell className="w-5 h-5" />, active: route().current('meeting.get')}, 
    { name: 'My Startup', link:route('startup'), icon: <Briefcase className="w-5 h-5" />, active:  route().current('startup') },
    { name: 'Find Investors', link:route('FindInvestor'), icon: <DollarSign className="w-5 h-5" />, active: route().current('FindInvestor') },
    { name: 'Call & Chats', link:route('video.get'), icon: <Video className="w-5 h-5" />, active: route().current('video.get') },
    { name: 'Documents', link:route("documents.get"), icon: <FileText className="w-5 h-5" />, active: route().current('documents.get') },
    { name: 'Payment', link:route("payment.get"), icon: <CreditCard  className="w-5 h-5" />, active: route().current('payment.get') },
  ];

  const settingsItems = [
    { name: 'Settings',link:route('settings'), icon: <Settings className="w-5 h-5"/>,active:route().current('settings') },
    { name: 'Help & Support',link:route('support'), icon: <HelpCircle className="w-5 h-5" /> ,active:route().current('support')},
  ];

  return (
    <>
      
      <div
        className={`
          flex flex-col h-screen w-64 bg-white shadow-xl p-6 transition-transform duration-300 ease-in-out
          fixed md:relative top-0 left-0 z-40
          ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0
        `}
      >
        {/* Navigation Section */}
        <div className="space-y-2 mb-8 mt-12 md:mt-0">
          {navItems.map((item, index) => (
            <NavItem key={index} name={item.name} link={item.link} icon={item.icon} active={item.active} />
          ))}
        </div>

        {/* Separator */}
        <div className="border-t border-gray-200 my-4 hidden md:block"></div>

        {/* Settings Section */}
        <div className="space-y-2 mb-8">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
            SETTINGS
          </h2>
          {settingsItems.map((item, index) => (
            <NavItem key={index} name={item.name} icon={item.icon} link={item.link} active={item.active} />
          ))}
        </div>

        {/* Contact/Support Section */}
        <div className="mt-auto p-4 bg-gray-50 rounded-lg hidden md:block">
          <p className="text-xs text-gray-500 mb-1">Need assistance?</p>
          <p className="text-sm font-semibold text-gray-700 mb-1">Contact Support</p>
          <a
            href="mailto:support@businessnexus.com"
            className="text-xs text-blue-500 hover:underline"
          >
            support@businessnexus.com
          </a>
        </div>
      </div>

      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-30 md:hidden"
          onClick={toggleMenu}
        ></div>
      )}
    </>
  );
}

const NavItem = ({ name,link, icon, active }) => {
  return (
    <Link
      href={link}
      className={`
        flex items-center space-x-4 p-3 rounded-lg transition-colors duration-200
        ${active
          ? 'bg-blue-100 text-blue-600 font-semibold'
          : 'text-gray-600 hover:bg-gray-100'
        }
      `}
    >
      {icon}
      <span>{name}</span>
    </Link>
  );
};
