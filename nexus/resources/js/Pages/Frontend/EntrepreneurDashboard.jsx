import React, { useState } from 'react';
import { Bell, Users, Calendar, Eye, MessageSquare, X, Check, PlusCircle } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import { useForm, usePage ,Head} from '@inertiajs/react';

const EntrepreneurDashboard = () => {
    const { auth } = usePage().props;
    const user = auth.user;

    const [collaborationRequests, setCollaborationRequests] = useState([
        {
            id: 1,
            name: 'Michael Rodriguez',
            time: 'about 2 years ago',
            status: 'Pending',
            message: 'I\'d like to explore potential investment in TechWave AI. Your AI-driven financial analytics platform aligns well with my investment thesis.',
            profilePic: 'https://placehold.co/40x40/E5E7EB/4B5563?text=MR',
            accepted: false,
        },
        {
            id: 2,
            name: 'Jennifer Lee',
            time: 'about 2 years ago',
            status: 'Accepted',
            message: 'Interested in discussing how TechWave AI can incorporate sustainable practices. Lets connect to explore potential collaboration.',
            profilePic: 'https://placehold.co/40x40/E5E7EB/4B5563?text=JL',
            accepted: true,
        },
    ]);

    const recommendedInvestors = [
        {
            name: 'Michael Rodriguez',
            profilePic: 'https://placehold.co/40x40/E5E7EB/4B5563?text=MR',
            investments: 12,
            stages: ['Seed', 'Series A'],
            interests: ['FinTech', 'SaaS', 'AI/ML'],
            bio: 'Early-stage investor with focus on B2B SaaS and fintech.',
            investmentRange: '$250K - $1.5M'
        }
    ];

    const handleAccept = (id) => {
        setCollaborationRequests(collaborationRequests.map(req =>
            req.id === id ? { ...req, status: 'Accepted' } : req
        ));
    };

    const handleDecline = (id) => {
        setCollaborationRequests(collaborationRequests.map(req =>
            req.id === id ? { ...req, status: 'Declined' } : req
        ));
    };

    
        return (
            <AdminLayout>                
                <div className="min-h-screen bg-gray-100 p-4 sm:p-8 font-sans">
                    <div className="max-w-7xl mx-auto">
                        {/* Header */}
                        <header className="flex flex-row sm:flex-row justify-between items-start sm:items-center mb-6">
                            <div className="space-y-1 mb-4 sm:mb-0">
                                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Welcome, {user.name}</h1>
                                <p className="text-sm sm:text-base text-gray-500">Here's what's happening with your startup today</p>
                            </div>
                            <button className="flex items-center space-x-2 bg-blue-600 text-white py-2 px-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors duration-200 sm:w-auto">
                                <PlusCircle size={18} />
                                <span>Find Investors</span>
                            </button>
                        </header>
    
                        {/* Info Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
                            <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg flex items-center space-x-4">
                                <div className="bg-blue-100 p-3 rounded-xl">
                                    <Bell size={20} className="text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-gray-500 text-sm">Pending Requests</p>
                                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800">1</h2>
                                </div>
                            </div>
                            <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg flex items-center space-x-4">
                                <div className="bg-green-100 p-3 rounded-xl">
                                    <Users size={20} className="text-gray-600" />
                                </div>
                                <div>
                                    <p className="text-gray-500 text-sm">Total Connections</p>
                                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800">1</h2>
                                </div>
                            </div>
                            <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg flex items-center space-x-4">
                                <div className="bg-yellow-100 p-3 rounded-xl">
                                    <Calendar size={20} className="text-green-600" />
                                </div>
                                <div>
                                    <p className="text-gray-500 text-sm">Upcoming Meetings</p>
                                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800">2</h2>
                                </div>
                            </div>
                        </div>
    
                        {/* Main Content Grid */}
                        <div className="grid grid-cols-6 lg:grid-cols-3 gap-6">
                            {/* Collaboration Requests */}
                            <div className="col-span-2 bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
                                <div className="flex flex-row sm:flex-row justify-between items-start sm:items-center mb-6">
                                    <h2 className="text-lg sm:text-xl font-bold text-gray-800">Collaboration Requests</h2>
                                    <span className="text-gray-500 text-sm mt-2 sm:mt-0">1 pending</span>
                                </div>
    
                                <div className="space-y-6">
                                    {collaborationRequests.map((request) => (
                                        <div key={request.id} className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0">
                                            <div className="flex items-start space-x-4 mb-3">
                                                <img src={request.profilePic} alt={request.name} className="w-10 h-10 rounded-full" />
                                                <div className="flex-1">
                                                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                                                        <p className="font-semibold text-gray-800">{request.name}</p>
                                                        <span className={`text-xs sm:text-sm font-semibold px-2 py-0.5 rounded-full mt-2 sm:mt-0 ${request.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                                                            }`}>
                                                            {request.status}
                                                        </span>
                                                    </div>
                                                    <p className="text-gray-500 text-sm">{request.time}</p>
                                                </div>
                                            </div>
                                            <p className="text-gray-600 mb-4">{request.message}</p>
                                            <div className="flex flex-wrap gap-2">
                                                {request.status === 'Pending' && (
                                                    <>
                                                        <button
                                                            className="flex items-center space-x-1 border border-gray-300 text-gray-700 py-1.5 px-4 rounded-full hover:bg-gray-200 transition-colors duration-200"
                                                            onClick={() => handleDecline(request.id)}
                                                        >
                                                            <X size={16} />
                                                            <span>Decline</span>
                                                        </button>
                                                        <button
                                                            className="flex items-center space-x-1 bg-green-500 text-white py-1.5 px-4 rounded-full hover:bg-green-600 transition-colors duration-200"
                                                            onClick={() => handleAccept(request.id)}
                                                        >
                                                            <Check size={16} />
                                                            <span>Accept</span>
                                                        </button>
                                                        <button className="flex items-center space-x-1 bg-blue-600 text-white py-1.5 px-4 rounded-full hover:bg-blue-700 transition-colors duration-200">
                                                            <MessageSquare size={16} />
                                                            <span>Message</span>
                                                        </button>
                                                    </>
                                                )}
                                                {request.status === 'Accepted' && (
                                                    <div className="flex flex-wrap gap-2">
                                                        <button className="flex items-center space-x-1 bg-blue-600 text-white py-1.5 px-4 rounded-full hover:bg-blue-700 transition-colors duration-200">
                                                            <MessageSquare size={16} />
                                                            <span>Message</span>
                                                        </button>
                                                        <button className="flex items-center space-x-1 border border-gray-300 text-gray-700 py-1.5 px-4 rounded-full hover:bg-gray-200 transition-colors duration-200">
                                                            <span>View Profile</span>
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
    
                            {/* Recommended Investors */}
                            <div className="col-span-1 bg-white p-6 sm:p-8 rounded-2xl shadow-lg h-fit mt-6 lg:mt-0">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-lg sm:text-xl font-bold text-gray-800">Recommended Investors</h2>
                                    <a href="#" className="text-blue-600 font-semibold text-sm hover:underline">View all</a>
                                </div>
    
                                {recommendedInvestors.map((investor, index) => (
                                    <div key={index} className="space-y-4">
                                        <div className="flex items-center space-x-4">
                                            <img src={investor.profilePic} alt={investor.name} className="w-12 h-12 rounded-full" />
                                            <div>
                                                <p className="font-bold text-gray-800">{investor.name}</p>
                                                <p className="text-gray-500 text-sm">Investor • {investor.investments} investments</p>
                                            </div>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {investor.stages.map((stage, i) => (
                                                <span key={i} className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full">{stage}</span>
                                            ))}
                                        </div>
                                        <div className="space-y-2">
                                            <h3 className="font-semibold text-gray-800">Investment Interests</h3>
                                            <div className="flex flex-wrap gap-2">
                                                {investor.interests.map((interest, i) => (
                                                    <span key={i} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">{interest}</span>
                                                ))}
                                            </div>
                                            <p className="text-sm text-gray-600">{investor.bio}</p>
                                        </div>
                                        <div className="space-y-2">
                                            <h3 className="font-semibold text-gray-800">Investment Range</h3>
                                            <p className="text-sm text-gray-600">{investor.investmentRange}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </AdminLayout>
        );
        
    
};

export default EntrepreneurDashboard;
