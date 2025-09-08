import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage,Link } from '@inertiajs/react';
import { FileText } from 'lucide-react';


const startup = ({ documents }) => {
    const { auth } = usePage().props;
    const user = auth.user;

    const nameParts = user.name?.trim().split(" ") ?? [];
    const firstName = nameParts[0] ?? "";
    const lastName = nameParts.slice(1).join(" ") || "";
    const firstInitial = firstName.charAt(0).toUpperCase();
    const lastInitial = lastName.charAt(0).toUpperCase();


    const profile = {
        name: 'Sarah Johnson',
        title: 'Founder at TechWave AI',
        profilePic: 'https://placehold.co/100x100/94A3B8/FFFFFF?text=SJ',
        status: 'online',
        tags: ['FinTech', 'San Francisco, CA', 'Founded 2021', '12 team members'],
    };

    const startup = {
        about: 'Serial entrepreneur with 10+ years of experience in SaaS and fintech.',
        problemStatement: 'AI-powered financial analytics platform helping SMBs make data-driven decisions.',
        solution: 'AI-powered financial analytics platform helping SMBs make data-driven decisions.',
        marketOpportunity: 'The FinTech market is experiencing significant growth, with a projected CAGR of 14.5% through 2027. Our solution addresses key pain points in this expanding market.',
        competitiveAdvantage: 'Unlike our competitors, we offer a unique approach that combines innovative technology with deep industry expertise, resulting in superior outcomes for our customers.',
    };

    const funding = {
        currentRound: '1.5M',
        valuationRange: '8M - $12M',
        previousFunding: {
            amount: '750K Seed',
            year: '(2022)',
        },
        fundingTimeline: [
            { round: 'Pre-seed', status: 'Completed' },
            { round: 'Seed', status: 'Completed' },
            { round: 'Series A', status: 'In Progress' },
        ],
    };

    // const documents = [
    //     { title: 'Pitch Deck', updated: '2 months ago' },
    // ];

    return (
        <AdminLayout>
            <div className="bg-slate-100 min-h-screen font-sans p-3 md:p-12">
                <div className="container mx-auto max-w-7xl">

                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between bg-white rounded-lg shadow-sm p-6 mb-8">
                        <div className="flex items-center mb-4 md:mb-0">
                            <div className="relative flex items-center justify-center w-16 h-16  font-semibold text-3xl text-white uppercase rounded-full bg-gray-700">
                                {firstInitial}{lastInitial}
                                <div className="absolute bottom-0 right-0 w-3 h-3 border-2 border-white rounded-full bg-emerald-500"></div>
                            </div>
                            <div className='pl-2'>
                                <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
                                <p className="text-gray-600 text-lg capitalize">{user.role}</p>
                            </div>
                        </div>
                        <button className="px-4 py-2 border border-gray-300 rounded-full text-gray-700 hover:bg-gray-50 transition-colors duration-200">
                            Edit Profile
                        </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h2 className="text-xl font-semibold mb-4 text-gray-800">About</h2>
                                <p className="text-gray-600">{startup.about}</p>
                            </div>
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h2 className="text-xl font-semibold mb-4 text-gray-800">Startup Overview</h2>
                                <div className="space-y-4 text-gray-600">
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Problem Statement</h3>
                                        <p>{startup.problemStatement}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Solution</h3>
                                        <p>{startup.solution}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Market Opportunity</h3>
                                        <p>{startup.marketOpportunity}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Competitive Advantage</h3>
                                        <p>{startup.competitiveAdvantage}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="lg:col-span-1 space-y-6">
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h2 className="text-xl font-semibold mb-4 text-gray-800">Funding</h2>
                                <div className="space-y-4 text-gray-600">
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Current Round</h3>
                                        <p className="text-2xl font-bold text-gray-800 mt-1">${funding.currentRound}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Valuation</h3>
                                        <p className="mt-1">${funding.valuationRange}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Previous Funding</h3>
                                        <p className="mt-1">{funding.previousFunding.amount} {funding.previousFunding.year}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Funding Timeline</h3>
                                        <ul className="mt-2 space-y-2">
                                            {funding.fundingTimeline.map((item, index) => (
                                                <li key={index} className="flex items-center">
                                                    <span className={`w-3 h-3 rounded-full mr-2 ${item.status === 'Completed' ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
                                                    <span>{item.round}</span>
                                                    <span className="ml-auto text-sm">{item.status}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h2 className="text-xl font-semibold mb-4 text-gray-800">Documents</h2>
                                <ul className="space-y-4">
                                    {documents.length > 0 ? (
                                        documents.map((doc, index) => (
                                            <li key={index} className="flex items-center justify-between text-gray-600">
                                                <div className="flex items-center">
                                                <FileText color="#5568e6" size={20} />
                                                    <div>
                                                        {/* <p className="font-semibold text-gray-800">{doc.title}</p> */}
                                                        <p className="pl-1 text-sm text-gray-500">{doc.file_name}</p>
                                                    </div>
                                                </div>
                                                <a href={route('documents.download',doc.id)} className="px-3 py-1 border border-gray-300 rounded-full text-gray-700 text-sm hover:bg-gray-50 transition-colors duration-200">
                                                    Download
                                                </a>
                                            </li>

                                        ))
                                    ) : (
                                        <p className="text-gray-600">No documents found.</p>

                                    )}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default startup;
