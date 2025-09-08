import React from "react";
import { useForm } from "@inertiajs/react";

export default function MeetingEditPopup({ isOpen, onClose, meeting }) {
    const { data, setData, patch, processing, errors, reset } = useForm({
        meeting_name: meeting?.meeting_name || "",
        meeting_date: meeting?.meeting_date || "",
        meeting_time: meeting?.meeting_time || "",
    });

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        patch(route("meeting.update", meeting.id), {
            onSuccess: () => {
                onClose();
                reset();
            },
        });
    };

    return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-lg">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-gray-800">Edit Meeting</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 text-2xl"
                    >
                        &times;
                    </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">
                            Meeting Title
                        </label>
                        <input
                            type="text"
                            value={data.meeting_name}
                            onChange={(e) =>
                                setData("meeting_name", e.target.value)
                            }
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.meeting_name && (
                            <p className="text-red-500 text-sm">
                                {errors.meeting_name}
                            </p>
                        )}
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">Date</label>
                        <input
                            type="date"
                            value={data.meeting_date}
                            onChange={(e) =>
                                setData("meeting_date", e.target.value)
                            }
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.meeting_date && (
                            <p className="text-red-500 text-sm">
                                {errors.meeting_date}
                            </p>
                        )}
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 mb-2">Time</label>
                        <input
                            type="time"
                            value={data.meeting_time}
                            onChange={(e) =>
                                setData("meeting_time", e.target.value)
                            }
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.meeting_time && (
                            <p className="text-red-500 text-sm">
                                {errors.meeting_time}
                            </p>
                        )}
                    </div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700"
                    >
                        {processing ? "Updating..." : "Update Meeting"}
                    </button>
                </form>
            </div>
        </div>
    );
}
