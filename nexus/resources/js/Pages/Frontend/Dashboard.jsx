import React, { useState } from 'react';
import { Bell, Users, Calendar, Eye, MessageSquare, X, Check, PlusCircle } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import { useForm, usePage ,Head} from '@inertiajs/react';
import InvestorDashboard from './InvestorDashboard';
import EntrepreneurDashboard from './EntrepreneurDashboard';

const Dashboard = () => {
    const { auth } = usePage().props;
    const user = auth.user;
    
    if (user.role === "investor") {
        return <InvestorDashboard user={user} />;
    }
    else if(user.role === "entrepreneur"){
        return <EntrepreneurDashboard user={user} />;
    }

    // if (user.role === "entrepreneur") {
    //     return <EntrepreneurDashboard user={user} />;
    // }


    // const [collaborationRequests, setCollaborationRequests] = useState([
    //     {
    //         id: 1,
    //         name: 'Michael Rodriguez',
    //         time: 'about 2 years ago',
    //         status: 'Pending',
    //         message: 'I\'d like to explore potential investment in TechWave AI. Your AI-driven financial analytics platform aligns well with my investment thesis.',
    //         profilePic: 'https://placehold.co/40x40/E5E7EB/4B5563?text=MR',
    //         accepted: false,
    //     },
    //     {
    //         id: 2,
    //         name: 'Jennifer Lee',
    //         time: 'about 2 years ago',
    //         status: 'Accepted',
    //         message: 'Interested in discussing how TechWave AI can incorporate sustainable practices. Lets connect to explore potential collaboration.',
    //         profilePic: 'https://placehold.co/40x40/E5E7EB/4B5563?text=JL',
    //         accepted: true,
    //     },
    // ]);

    // const recommendedInvestors = [
    //     {
    //         name: 'Michael Rodriguez',
    //         profilePic: 'https://placehold.co/40x40/E5E7EB/4B5563?text=MR',
    //         investments: 12,
    //         stages: ['Seed', 'Series A'],
    //         interests: ['FinTech', 'SaaS', 'AI/ML'],
    //         bio: 'Early-stage investor with focus on B2B SaaS and fintech.',
    //         investmentRange: '$250K - $1.5M'
    //     }
    // ];

    // const handleAccept = (id) => {
    //     setCollaborationRequests(collaborationRequests.map(req =>
    //         req.id === id ? { ...req, status: 'Accepted' } : req
    //     ));
    // };

    // const handleDecline = (id) => {
    //     setCollaborationRequests(collaborationRequests.map(req =>
    //         req.id === id ? { ...req, status: 'Declined' } : req
    //     ));
    // };

    
        return (
            <AdminLayout>                
                <div className="p-6">No dashboard available for this role.</div>;
            </AdminLayout>
        );
        
    
};

export default Dashboard;
