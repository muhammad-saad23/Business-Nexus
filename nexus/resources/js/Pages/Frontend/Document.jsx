import AdminLayout from '@/Layouts/AdminLayout';
import React, { useState } from 'react';
import { FileText, Download, X, Share2, Upload } from 'lucide-react';
import { useForm ,router} from '@inertiajs/react';
// import { Inertia } from '@inertiajs/inertia';

const Documents = ({ documents }) => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const { data, setData, post, reset } = useForm({
    file_name: null,
  });

  // Handle file select
  const handleFileChange = (event) => {
    setData("file_name", event.target.files[0]);
  };

  // Handle file upload
  const handleUpload = (e) => {
    e.preventDefault();

    post(route("documents.store"), {
      forceFormData: true,
      onSuccess: () => {
        reset();
        setIsPopupOpen(false);
      },
      onError: (errors) => {
        console.error("Upload failed:", errors);
        alert("Upload failed. Please try again.");
      },
    });
  };

  // Handle delete
  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this document?")) {
      router.delete(route("documents.delete", { id }), {
        onSuccess: () => {
          alert("Document deleted successfully!");
        },
        onError: () => {
          alert("Failed to delete document.");
        },
      });
    }
  };

  const ActionButtons = ({ id }) => (
    <div className="flex items-center px-6 space-x-4 text-gray-700">
      <button className="hover:text-blue-600">
        <a href={route("documents.download", { id })}>
        <Download size={22} />
        </a>
      </button>
      <button className="hover:text-blue-500 transition-colors">
        <Share2 size={22} />
      </button>
      <button
        onClick={() => handleDelete(id)}
        className="hover:text-red-600 transition-colors"
      >
        <X size={22} />
      </button>
    </div>
  );

  const DocumentRow = ({ id, name, size, modified, type }) => {
    const formattedDate = modified
      ? new Date(modified).toLocaleString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      : "N/A";
  
    return (
      <div className="flex items-center justify-between p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors rounded-lg">
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0">
            <FileText color="#5568e6" size={30} />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center">
              <span className="font-medium text-gray-900">{name}</span>
            </div>
            <span className="text-sm text-gray-500">
              {type.charAt(0).toUpperCase() + type.slice(1)} file • {size} bytes • Modified {formattedDate}
            </span>
          </div>
        </div>
        <ActionButtons id={id} />
      </div>
    );
  };
  

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gray-100 font-sans p-8 flex justify-center">
        <div className="w-full max-w-7xl bg-white rounded-xl shadow-lg flex overflow-hidden">
          <div className="flex-1 p-6">
            {/* Header */}
            <div className="mb-8 flex justify-between items-center upload">
              <div>
                <h1 className="capitalize text-3xl font-extrabold">Documents</h1>
                <span className="text-gray-600">
                  Manage your startup&apos;s important files
                </span>
              </div>
              <button
                onClick={() => setIsPopupOpen(true)}
                className="flex items-center bg-blue-600 text-white capitalize p-3 rounded-lg transition hover:bg-blue-700"
                type="button"
              >
                <Upload size={20} /> <span className="pl-2">Upload document</span>
              </button>
            </div>

            {/* Upload Modal */}
            {isPopupOpen && (
              <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center p-4 z-50">
                <div className="relative bg-white rounded-xl shadow-2xl p-8 w-full max-w-lg">
                  {/* Close button */}
                  <button
                    onClick={() => {
                      setIsPopupOpen(false);
                      reset();
                    }}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                  >
                    <X />
                  </button>

                  <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                    Upload Your Document
                  </h2>

                  <form onSubmit={handleUpload} encType="multipart/form-data">
                    <div
                      className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 cursor-pointer"
                      onClick={() => document.getElementById("file-input").click()}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="mx-auto h-12 w-12 text-gray-400 mb-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                        />
                      </svg>
                      <p className="text-gray-500 font-medium text-lg">
                        Drag & drop files here or{" "}
                        <span className="text-blue-600 font-semibold hover:underline">
                          click to browse
                        </span>
                      </p>
                      <input
                        id="file-input"
                        type="file"
                        name="file_name"
                        className="hidden"
                        onChange={handleFileChange}
                      />
                    </div>
                  </form>

                  {data.file_name && (
                    <p className="mt-4 text-sm text-gray-600 font-medium text-center">
                      Selected file:{" "}
                      <span className="font-semibold text-gray-800">
                        {data.file_name.name}
                      </span>
                    </p>
                  )}

                  <button
                    onClick={handleUpload}
                    className={`w-full mt-6 px-4 py-3 font-semibold text-lg text-white rounded-lg transition-colors ${
                      data.file_name
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-gray-400 cursor-not-allowed"
                    }`}
                    disabled={!data.file_name}
                  >
                    Upload
                  </button>
                </div>
              </div>
            )}

            {/* Document List */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">All Documents</h2>
            </div>

            <div className="space-y-4">
              {documents.length > 0 ? (
                documents.map((doc) => (
                  <DocumentRow
                    key={doc.id}
                    id={doc.id}
                    name={doc.file_name}
                    size={doc.size}
                    modified={doc.created_at}
                    type={doc.mime_type}
                  />
                ))
              ) : (
                <p className="text-gray-600">No documents found.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Documents;
