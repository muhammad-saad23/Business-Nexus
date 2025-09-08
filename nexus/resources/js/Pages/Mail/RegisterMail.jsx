import React from "react";

export default function RegisterMail({ msg1, msg2, user }) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-lg w-full text-center">
        {/* Heading */}
        <h1 className="text-3xl font-bold text-gray-800">{msg1}</h1>

        {/* Subtext */}
        <p className="mt-4 text-gray-600">{msg2}</p>

        {/* User info (optional) */}
        {user && (
          <div className="mt-6 bg-gray-50 p-4 rounded-lg border">
            <p className="text-gray-700">
              <span className="font-semibold">Name:</span> {user.name}
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Email:</span> {user.email}
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Role:</span> {user.role}
            </p>
          </div>
        )}

        {/* CTA button */}
        {/* <div className="mt-8">
          <a
            href="/login"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition"
          >
            Go to Login
          </a>
        </div> */}
      </div>
    </div>
  );
}
