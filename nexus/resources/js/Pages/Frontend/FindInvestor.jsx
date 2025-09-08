import AdminLayout from '@/Layouts/AdminLayout';
import { usePage, Link } from '@inertiajs/react';
import React, { useState } from 'react';

const FindInvestor = ({ investors }) => {
    const { auth } = usePage().props;
    const user = auth.user;

    const [searchTerm, setSearchTerm] = useState('');

    const filteredInvestors = investors.filter((investor) =>
        (investor.name ?? "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (investor.email ?? "").toLowerCase().includes(searchTerm.toLowerCase()) 
        // (investor.role ?? "").toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <AdminLayout>
            <div className="min-h-screen bg-gray-100 p-8 font-sans antialiased">
                <div className="mb-5">
                    <h1 className="text-3xl font-semibold">Find Investors</h1>
                    <p className="text-gray-600 tracking-wide">
                        Connect with investors who match your startup's needs
                    </p>
                </div>

                <div className="max-w-6xl mx-auto space-y-6">
                    {/* Search Bar */}
                    <div className="flex justify-between items-center">
                        <div className="relative flex-grow">
                            <input
                                type="text"
                                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150 ease-in-out"
                                placeholder="Search investors by name, interests, or keywords..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="flex-shrink-0 ml-4 text-gray-500">
                            <span className="font-semibold text-gray-800">
                                {filteredInvestors.length}
                            </span>{" "}
                            results
                        </div>
                    </div>

                    {/* Investor Cards OR Empty State */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                        {filteredInvestors.length > 0 ? (
                            filteredInvestors.map((investor) => {
                                const nameParts = investor.name?.trim().split(" ") ?? [];
                                const firstName = nameParts[0] ?? "";
                                const lastName = nameParts.slice(1).join(" ") || "";
                                const firstInitial = firstName.charAt(0).toUpperCase();
                                const lastInitial = lastName.charAt(0).toUpperCase();

                                return (
                                    <div
                                        key={investor.id}
                                        className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
                                    >
                                        <div className="flex items-center">
                                            <img
                                                src={`https://placehold.co/80x80/284b63/FFFFFF?text=${firstInitial}${lastInitial}`}
                                                alt={investor.name}
                                                className="w-16 h-16 rounded-full border border-gray-200"
                                            />

                                            <div className="ml-4">
                                                <h3 className="text-xl font-semibold text-gray-800">
                                                    {investor.name}
                                                </h3>
                                                <div className="flex items-center text-sm text-gray-500 mt-1">
                                                    <span>{investor.title || 'Investor'}</span>
                                                    <span className="mx-2">•</span>
                                                    <span>{investor.investments || 0} investments</span>
                                                </div>
                                                <div className="flex space-x-2 mt-2">
                                                    {investor.stages?.map((stage) => (
                                                        <span
                                                            key={stage}
                                                            className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800"
                                                        >
                                                            {stage}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-4">
                                            <h4 className="text-md font-medium text-gray-800">
                                                Investment Interests
                                            </h4>
                                            <div className="flex flex-wrap gap-2 mt-2">
                                                {investor.interests?.map((interest) => (
                                                    <span
                                                        key={interest}
                                                        className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-200 text-gray-700"
                                                    >
                                                        {interest}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* <p className="mt-4 text-sm text-gray-600">{investor.bio}</p> */}

                                        <div className="mt-4 text-sm text-gray-600">
                                            <h4 className="font-medium text-gray-800">
                                                Investment Range
                                            </h4>
                                            <span className="mt-1">{investor.investmentRange}</span>
                                        </div>

                                        <div className="mt-6 flex space-x-4">
                                            <button className="flex-1 flex items-center justify-center px-4 py-2 text-sm font-semibold text-gray-700 bg-white rounded-lg border border-gray-300 shadow-sm hover:bg-gray-100">
                                                Message
                                            </button>
                                            <Link
                                                href={route('FindInvestor', investor.id)}
                                                className="flex-1 inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100"
                                            >
                                                View Profile →
                                            </Link>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="col-span-2 text-center py-10 text-gray-500">
                                🚫 No investors found
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default FindInvestor;
