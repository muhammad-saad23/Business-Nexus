import AdminLayout from '@/Layouts/AdminLayout';
import React, { useState } from 'react';
import ReactDOM from 'react-dom';

const Support = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const faqs = [
    {
      question: 'How do I connect with investors?',
      answer: 'You can browse our investor directory and send connection requests. Once an investor accepts, you can start messaging them directly through our platform.',
    },
    {
      question: 'What should I include in my startup profile?',
      answer: 'Your startup profile should include a compelling pitch, funding needs, team information, market opportunity, and any traction or metrics that demonstrate your progress.',
    },
    {
      question: 'How do I share documents securely?',
      answer: 'You can upload documents to your secure document vault and selectively share them with connected investors. All documents are encrypted and access-controlled.',
    },
  ];

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredFaqs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminLayout>
    <div className="min-h-screen bg-gray-100 p-5 font-sans antialiased">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Help & Support Section */}
        <section className="bg-white p-8 rounded-lg shadow-sm">
          <div className="border-b border-gray-200 pb-4">
            <h1 className="text-2xl font-semibold text-gray-800">Help & Support</h1>
            <p className="text-gray-500 mt-1">Find answers to common questions or get in touch with our support team</p>
          </div>
          <div className="mt-6">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
              </span>
              <input
                type="text"
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150 ease-in-out"
                placeholder="Search help articles..."
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {/* Documentation Card */}
            <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
              <div className="p-4 bg-blue-100 rounded-full text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.125 3.75a4.5 4.5 0 0 1 5.712 5.28M10.125 3.75h9.75V15.75m-9.75-9.75a4.5 4.5 0 0 0-5.712 5.28m5.712-5.28L3.75 15.75m16.5-7.5-6.75 6.75m-4.5 5.25H3.75a2.25 2.25 0 0 1-2.25-2.25V6.75a2.25 2.25 0 0 1 2.25-2.25h9.75A2.25 2.25 0 0 1 15.75 6.75v8.25m-6.75-4.5h.008v.008h-.008v-.008ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-800">Documentation</h3>
              <p className="mt-2 text-sm text-gray-500">Browse our detailed documentation and guides</p>
              <a href="#" className="mt-4 inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-500 transition-colors">
                View Docs
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 ml-1">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
            </div>
            {/* Live Chat Card */}
            <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
              <div className="p-4 bg-blue-100 rounded-full text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM12 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm3.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12c0 4.97-3.693 9-8.25 9c-1.399 0-2.735-.453-3.86-1.229a4.5 4.5 0 0 0-3.376-.893c-.856.24-1.722.254-2.457.112-1.03-.194-2.222-.44-3.585-.119a1.5 1.5 0 0 0-1.229 1.488L2 14.25l-.25-1.5c.092-.55.337-1.12.75-1.5c.413-.38.922-.61 1.458-.684.536-.073 1.054-.08 1.57-.015.516.065 1.026.19 1.52.348.494.158.98.354 1.455.58a8.25 8.25 0 0 0 7.218 5.757Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a.375.375 0 1 1 0 .75a.375.375 0 0 1 0-.75Z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-800">Live Chat</h3>
              <p className="mt-2 text-sm text-gray-500">Chat with our support team in real-time</p>
              <button className="mt-4 px-6 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
                Start Chat
              </button>
            </div>
            {/* Contact Us Card */}
            <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
              <div className="p-4 bg-blue-100 rounded-full text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091L18.274 16.48a1.125 1.125 0 0 1-.989-.472l-.744-1.242a1.125 1.125 0 0 1 .436-1.503l.635-.318a1.125 1.125 0 0 1 1.107-.023l.169.096a1.125 1.125 0 0 0 1.14-.093l2.673-1.636a1.125 1.125 0 0 0 .61-.954V6.75c0-1.036-.84-1.875-1.875-1.875h-2.25a1.875 1.875 0 0 0-1.875 1.875v2.25h-6.75V6.75c0-1.036-.84-1.875-1.875-1.875H2.25a1.875 1.875 0 0 0-1.875 1.875v12.25c0 1.036.84 1.875 1.875 1.875h2.25" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-800">Contact Us</h3>
              <p className="mt-2 text-sm text-gray-500">Get help via email or phone</p>
              <button className="mt-4 inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-700 bg-white rounded-lg border border-gray-300 shadow-sm hover:bg-gray-100 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5M4.5 6.75v10.5M12 3v18" />
                </svg>
                Contact Support
              </button>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-white p-8 rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold text-gray-800">Frequently Asked Questions</h2>
          <div className="mt-6 space-y-4">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, index) => (
                <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0 last:pb-0">
                  <h3 className="font-medium text-gray-800">{faq.question}</h3>
                  <p className="mt-1 text-gray-600">{faq.answer}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No matching FAQs found.</p>
            )}
          </div>
        </section>
      </div>
    </div>
    </AdminLayout>
  );
};

// const container = document.getElementById('root');
// ReactDOM.render(<App />, container);

export default Support;
