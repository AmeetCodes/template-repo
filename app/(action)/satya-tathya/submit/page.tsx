"use client";
import React, { useState } from 'react';
import { Shield, UploadCloud, CheckCircle, XCircle } from 'lucide-react';

// --- Helper Functions ---

/**
 * A simple simulated cryptographic hash function placeholder.
 * In a real application, this would be generated server-side after encryption.
 */
const generateCaseKeyHash = (): string => {
    const randomBytes = Array.from({ length: 16 }, () => Math.floor(Math.random() * 256).toString(16).padStart(2, '0')).join('');
    // Simulate a short, unique, and memorable cryptographic hash
    return 'SATYA-' + randomBytes.substring(0, 12).toUpperCase();
};

// --- Sub-Component: Evidence Uploader Placeholder ---

const EvidenceUploaderPlaceholder: React.FC = () => (
    <div className="mt-4 border-2 border-dashed border-purple-300 rounded-xl p-6 text-center bg-purple-50 hover:bg-purple-100 transition duration-300 cursor-pointer">
        <UploadCloud className="w-10 h-10 mx-auto text-purple-500" />
        <p className="mt-2 text-sm text-purple-700 font-semibold">
            Drag & drop evidence files here, or click to browse.
        </p>
        <p className="text-xs text-gray-500 mt-1">
            Max 5 files (PDFs, Images, Videos). Maximum 25MB total.
        </p>
        <div className="mt-3 p-2 bg-yellow-100 border border-yellow-300 rounded-lg">
            <p className="text-xs font-medium text-yellow-800 flex items-start">
                <Shield className="w-4 h-4 mr-2 mt-0.5 shrink-0" />
                <span className="text-left">
                    **Crucial Privacy Warning:** All files are end-to-end encrypted immediately upon upload. *DO NOT* include identifying metadata (names, locations) in file content unless it is essential for the case.
                </span>
            </p>
        </div>
    </div>
);


// --- Sub-Component: Submission Success Modal ---

interface SubmissionModalProps {
    caseKey: string;
    onClose: () => void;
}

const SubmissionModal: React.FC<SubmissionModalProps> = ({ caseKey, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center p-4 z-50">
        <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 text-center transform transition-all duration-300 scale-100">
            <CheckCircle className="w-16 h-16 text-teal-500 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900">Report Submitted!</h2>
            <p className="mt-2 text-gray-600">
                Your report has been received and encrypted securely. Verification is now pending.
            </p>
            
            <div className="mt-6 bg-teal-50 border border-teal-300 p-4 rounded-xl">
                <p className="text-sm font-semibold text-teal-700">Your Unique Case Key:</p>
                <div className="mt-2 text-2xl font-mono font-extrabold text-teal-800 break-all p-2 bg-white rounded">
                    {caseKey}
                </div>
            </div>

            <p className="mt-4 text-sm text-gray-500">
                **Please save this key securely.** You will need it to check the status of your report without logging in or providing personal details.
            </p>

            <button 
                onClick={onClose}
                className="mt-6 w-full px-6 py-3 bg-teal-600 text-white font-bold rounded-xl shadow-lg hover:bg-teal-700 transition duration-150"
            >
                Close and Check Status
            </button>
        </div>
    </div>
);

// --- Main Page Component ---

export default function SubmitPage() {
    const [formData, setFormData] = useState({
        projectID: '',
        description: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [caseKey, setCaseKey] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!formData.description.trim()) {
            console.error('Description is required.');
            return;
        }

        setIsSubmitting(true);
        
        // --- Step 5: Submission Simulation ---
        setTimeout(() => {
            const generatedKey = generateCaseKeyHash();
            setCaseKey(generatedKey);
            setIsSubmitting(false);
            setIsSubmitted(true);
            setFormData({ projectID: '', description: '' }); // Clear form
        }, 2000); // Simulate network latency and encryption process
    };

    return (
        <div className="min-h-full py-8 lg:py-12 bg-gray-50">
            
            {/* Modal Display */}
            {isSubmitted && <SubmissionModal caseKey={caseKey} onClose={() => setIsSubmitted(false)} />}

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header */}
                <header className="mb-8 text-center">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
                        Civic Watchdog <span className="text-red-600 text-3xl sm:text-4xl font-semibold">(SatyaTathya)</span>
                    </h1>
                    <p className="mt-3 text-xl text-gray-500 max-w-2xl mx-auto">
                        Anonymously report corruption, waste, or misuse of public funds. Your identity is protected.
                    </p>
                </header>

                {/* Reporting Form */}
                <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-2xl border-t-8 border-red-600">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">File Your Report</h2>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Project ID (Optional) */}
                        <div>
                            <label htmlFor="projectID" className="block text-sm font-medium text-gray-700">
                                Associated Project/Tender ID (Optional)
                            </label>
                            <input
                                type="text"
                                name="projectID"
                                id="projectID"
                                value={formData.projectID}
                                onChange={handleChange}
                                placeholder="E.g., BIKAS-10293 or BOLPATRA-4567"
                                className="mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:border-red-500 focus:ring-red-500 p-3"
                                disabled={isSubmitting}
                            />
                            <p className="mt-2 text-xs text-gray-500">
                                If you know the specific project or tender ID, providing it helps streamline verification.
                            </p>
                        </div>

                        {/* Description (Required) */}
                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                                Detailed Description of the Incident (Required)
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                rows={6}
                                value={formData.description}
                                onChange={handleChange}
                                required
                                placeholder="Describe the Who, What, Where, and When of the incident. Be as specific as possible regarding dates, locations (municipality, ward), and the entities involved."
                                className="mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:border-red-500 focus:ring-red-500 p-3"
                                disabled={isSubmitting}
                            ></textarea>
                            <p className="mt-2 text-xs text-red-500">
                                Do not include personal identifying information about yourself here.
                            </p>
                        </div>

                        {/* Evidence Uploader (Simulated) */}
                        <EvidenceUploaderPlaceholder />

                        {/* Submission Button */}
                        <button
                            type="submit"
                            className={`w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-lg text-lg font-bold text-white transition duration-200 
                                ${isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 hover:shadow-xl'}`}
                            disabled={isSubmitting || !formData.description.trim()}
                        >
                            {isSubmitting ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Encrypting & Submitting...
                                </>
                            ) : (
                                'Submit Anonymous Report'
                            )}
                        </button>
                    </form>
                </div>
                
                {/* Key Status Check Box */}
                <div className="mt-8 bg-white p-6 rounded-xl shadow border border-gray-200">
                    <h3 className="text-xl font-bold text-gray-800 flex items-center mb-4">
                        <Shield className="w-6 h-6 mr-3 text-red-500" />
                        Check Report Status
                    </h3>
                    <p className="text-gray-600 mb-4">
                        Enter your unique **Case Key** below to track the verification process and view updates on your report, maintaining full anonymity.
                    </p>
                    <div className="flex space-x-3">
                        <input
                            type="text"
                            placeholder="Enter your SATYA-KEY here"
                            className="grow border-gray-300 rounded-lg shadow-sm focus:border-red-500 focus:ring-red-500 p-3"
                        />
                        <button
                            className="px-6 py-3 bg-gray-800 text-white font-semibold rounded-lg hover:bg-gray-900 transition duration-150 whitespace-nowrap"
                            // In a real app, this would route to a status page
                        >
                            Track Status
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}