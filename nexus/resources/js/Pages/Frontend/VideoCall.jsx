import React, { useState } from "react";
import { usePage } from "@inertiajs/react";
import ZegoVideo from "./ZegoVideo";
import AdminLayout from "@/Layouts/AdminLayout";
import { Phone } from "lucide-react";


const VideoCall = ({ users }) => {
  const { auth } = usePage().props;
  const currentUser = auth.user;

  const [callUser, setCallUser] = useState(null);

  return (
    <AdminLayout>
    <div className="flex items-center justify-center bg-gray-100 p-4 min-w-full">
      {callUser ? (
        <ZegoVideo
          userName={currentUser.name}
          caller={currentUser}
          callee={callUser}
        />
      ) : (
        <AvailableUsers users={users} onCallClick={setCallUser} />
      )}
    </div>
    </AdminLayout>
  );
};

const AvailableUsers = ({ users, onCallClick }) => {
  return (
      <div className="bg-white rounded-lg shadow-lg overflow-hidden w-full max-w-4xl mx-auto">
        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">
            Available Users
          </h2>
        </div>

       
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 text-sm sm:text-base">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Call
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user) => (
                <tr
                  key={user.id}
                  className="hover:bg-gray-50 transition-colors duration-200"
                >
                  <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                    <div className="text-xl text-gray-900 font-bold">{user.name}</div>
                  </td>
                  <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => onCallClick(user)}
                      className="text-white bg-slate-500 hover:bg-slate-600 p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-transform transform hover:scale-105"
                    >
                      <Phone size={22}/>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
  );
};

export default VideoCall;
