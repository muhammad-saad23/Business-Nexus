import AdminLayout from '@/Layouts/AdminLayout';
import React, { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import { Head, useForm, router } from '@inertiajs/react';
import UpdateMeeting from "./UpdateMeeting";
import { Select } from '@headlessui/react';


const MeetingList = ({ meetings, onOpenPopup, onUpdateStatus, option, setStatusFilter, statusFilter, handleCancel,setSelectedMeeting,setEditPopupOpen }) => (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <div className="mb-7">
            <h2 className="text-2xl font-bold text-gray-800">Upcoming Meetings</h2>
            <div className="flex justify-end gap-6">
                <select
                    id="status"
                    name="status"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-md"
                    aria-label="Project status"
                >
                    {option.map((filter) => (
                        <option className='capitalize' value={filter.value}>{filter.label}</option>
                    ))}
                </select>
                <button
                    onClick={onOpenPopup}
                    className="flex bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                    <span className="pr-1"><Plus /></span>
                    Add Meeting
                </button>
            </div>

        </div>

        <div className="overflow-x-auto">
            <div className="grid grid-cols-3 gap-4 bg-gray-200 px-4 py-2 rounded-md font-semibold text-gray-700 text-md uppercase tracking-wide">
                <div>Meeting</div>
                <div className='text-center'>Status</div>
                <div className="text-center ml-24">Actions</div>
            </div>
            <ul className="space-y-4">
                {meetings.length > 0 ? (
                    meetings.map((meeting) => (
                        <li key={meeting.id} className="p-4 bg-gray-50 rounded-md shadow-sm border flex justify-between items-center">
                            <div>

                                <p className="font-semibold text-lg text-gray-900">{meeting.meeting_name}</p>
                                <p className="text-sm text-gray-600 mt-1">
                                    <span className="font-medium">Date:</span> {meeting.meeting_date} at {meeting.meeting_time}
                                </p>
                            </div>

                            <div className="flex space-x-2 items-center">
                                {meeting.status === 'pending' ? (
                                    <>
                                        <button
                                            onClick={() => onUpdateStatus(meeting.id, 'accepted')}
                                            className="bg-green-500 text-white px-3 py-1.5 rounded-md text-sm hover:bg-green-600"
                                        >
                                            Accept
                                        </button>
                                        <button
                                            onClick={() => onUpdateStatus(meeting.id, 'rejected')}
                                            className="bg-red-500 text-white px-3 py-1.5 rounded-md text-sm hover:bg-red-600"
                                        >
                                            Reject
                                        </button>
                                    </>
                                ) : (
                                    <span className={`font-semibold text-sm ${meeting.status === 'accepted' ? 'text-green-600' : 'text-red-600'}`}>
                                        {meeting.status.charAt(0).toUpperCase() + meeting.status.slice(1)}
                                    </span>
                                )}

                            </div>
                            <div>
                                <div className="flex gap-3">
                                    <button onClick={() => {
                                        setSelectedMeeting(meeting);
                                        setEditPopupOpen(true);
                                    }} className="bg-green-600 p-2 text-white rounded-md tracking-wide font-semibold text-lg cursor-pointer capitalize transition hover:bg-green-700">update</button>

                                    <button onClick={() => handleCancel(meeting.id)} className="bg-red-500 p-2 text-white rounded-md tracking-wide font-semibold text-lg cursor-pointer capitalize transition hover:bg-red-600">cancel</button>
                                </div>

                            </div>
                        </li>
                    ))
                ) : (
                    <p className="text-gray-500 text-center py-4">No meetings scheduled. Click "Add Meeting" to get started! 🗓️</p>
                )}
            </ul>
        </div>
    </div>
);

const MeetingPopup = ({ isOpen, onClose }) => {
    const { data, setData, post, processing, errors, reset } = useForm({
        meeting_name: '',
        meeting_date: '',
        meeting_time: '',
    });

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('meeting.store'), {
            onSuccess: () => {
                onClose();
                reset();
            }
        });
    };


    return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-lg">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-gray-800">Add New Meeting</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor='meeting_name' className="block text-gray-700 mb-2">Meeting Title</label>
                        <input
                            type="text"
                            name='meeting_name'
                            id='meeting_name'
                            value={data.meeting_name}
                            onChange={(e) => setData('meeting_name', e.target.value)}
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                            placeholder='Enter Meeting Name'
                        />
                        {errors.meeting_name && <p className="text-red-500 text-sm">{errors.meeting_name}</p>}
                    </div>
                    <div className="mb-4">
                        <label htmlFor='meeting_date' className="block text-gray-700 mb-2">Date</label>
                        <input
                            type="date"
                            name='meeting_date'
                            id='meeting_date'
                            value={data.meeting_date}
                            onChange={(e) => setData('meeting_date', e.target.value)}
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.meeting_date && <p className="text-red-500 text-sm">{errors.meeting_date}</p>}
                    </div>
                    <div className="mb-6">
                        <label htmlFor='meeting_time' className="block text-gray-700 mb-2">Time</label>
                        <input
                            type="time"
                            name='meeting_time'
                            id='meeting_time'
                            value={data.meeting_time}
                            onChange={(e) => setData('meeting_time', e.target.value)}
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.meeting_time && <p className="text-red-500 text-sm">{errors.meeting_time}</p>}
                    </div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full bg-green-600 text-white py-2.5 rounded-lg font-medium hover:bg-green-700"
                    >
                        {processing ? 'Saving...' : 'Save Meeting'}
                    </button>
                </form>
            </div>
        </div>
    );
};

function Meeting({ meetings }) {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [statusFilter, setStatusFilter] = useState('all');

    const [editPopupOpen, setEditPopupOpen] = useState(false);
    const [selectedMeeting, setSelectedMeeting] = useState(null);

    const filtered = useMemo(() => {
        if (statusFilter === 'all') return meetings;
        return meetings.filter(m => (m.status || 'pending') === statusFilter);
    }, [meetings, statusFilter]);


    const updateMeetingStatus = (id, status) => {
        router.patch(route('meeting.updateStatus', id), { status });

    };

    const option = [
        { label: 'All status', value: 'all' },
        { label: 'pending', value: 'pending' },
        { label: 'accepted', value: 'accepted' },
        { label: 'rejected', value: 'rejected' },
    ]

    const handleCancel = (id) => {
        if (confirm('Are you sure you want to delete this product?')) {
            router.delete(route('meeting.delete', id));
        }
    }

    return (
        <AdminLayout>
            <Head title="Meetings" />
            <div className="min-h-screen bg-gray-100 p-8 flex justify-center">
                <div className="w-full max-w-5xl">
                    <MeetingList
                        meetings={filtered}
                        onOpenPopup={() => setIsPopupOpen(true)}
                        onUpdateStatus={updateMeetingStatus}
                        handleCancel={handleCancel}
                        setStatusFilter={setStatusFilter}
                        statusFilter={statusFilter}
                        option={option}
                        setEditPopupOpen={setEditPopupOpen}
                        setSelectedMeeting={setSelectedMeeting}
                    />
                    <MeetingPopup
                        isOpen={isPopupOpen}
                        onClose={() => setIsPopupOpen(false)}
                    />
                    <UpdateMeeting
                        isOpen={editPopupOpen}
                        onClose={() => setEditPopupOpen(false)}
                        meeting={selectedMeeting}
                    />
                </div>
            </div>
        </AdminLayout>
    );
}

export default Meeting;
