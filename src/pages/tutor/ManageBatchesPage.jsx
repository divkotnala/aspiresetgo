import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTutorBatches, createTutorBatch, deleteTutorBatch } from '../../store/slices/groupBatchSlice';
import { FaTrash, FaPlusCircle } from 'react-icons/fa';

const ManageBatchesPage = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { batches, status } = useSelector((state) => state.groupBatches);

    const [formData, setFormData] = useState({
        title: '',
        subject: '',
        price: '',
        seatsTotal: '',
    });

    useEffect(() => {
        if (user) {
            dispatch(fetchTutorBatches(user.$id));
        }
    }, [dispatch, user]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const batchData = {
            ...formData,
            tutorId: user.$id,
            price: parseFloat(formData.price),
            seatsTotal: parseInt(formData.seatsTotal, 10),
        };
        dispatch(createTutorBatch(batchData));
        // Reset form after submission
        setFormData({ title: '', subject: '', price: '', seatsTotal: '' });
    };
    
    const handleDelete = (batchId) => {
        if (window.confirm('Are you sure you want to delete this batch? This action cannot be undone.')) {
            dispatch(deleteTutorBatch(batchId));
        }
    };

    return (
        <div className="min-h-screen bg-black/93 text-white p-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Create Batch Form */}
                <div className="lg:col-span-1">
                    <div className="bg-gray-900 p-6 rounded-lg shadow-lg sticky top-8">
                        <h2 className="text-2xl font-bold text-[#D4AF37] mb-6 flex items-center gap-3">
                            <FaPlusCircle /> Create New Group Batch
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="title" className="block text-sm font-semibold mb-1 text-gray-400">Batch Title</label>
                                <input type="text" name="title" value={formData.title} onChange={handleInputChange} placeholder="e.g., Class 10 Maths Revision" required className="w-full bg-gray-800 border border-gray-700 rounded-lg p-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]" />
                            </div>
                             <div>
                                <label htmlFor="subject" className="block text-sm font-semibold mb-1 text-gray-400">Subject</label>
                                <input type="text" name="subject" value={formData.subject} onChange={handleInputChange} placeholder="e.g., Mathematics" required className="w-full bg-gray-800 border border-gray-700 rounded-lg p-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="price" className="block text-sm font-semibold mb-1 text-gray-400">Price (₹)</label>
                                    <input type="number" name="price" value={formData.price} onChange={handleInputChange} placeholder="e.g., 5000" required className="w-full bg-gray-800 border border-gray-700 rounded-lg p-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]" />
                                </div>
                                <div>
                                    <label htmlFor="seatsTotal" className="block text-sm font-semibold mb-1 text-gray-400">Total Seats</label>
                                    <input type="number" name="seatsTotal" value={formData.seatsTotal} onChange={handleInputChange} placeholder="e.g., 10" required className="w-full bg-gray-800 border border-gray-700 rounded-lg p-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]" />
                                </div>
                            </div>
                            <button type="submit" className="w-full bg-[#D4AF37] text-black font-bold py-3 px-8 rounded-lg transition-transform duration-300 hover:scale-105">
                                Create Batch
                            </button>
                        </form>
                    </div>
                </div>

                {/* Existing Batches List */}
                <div className="lg:col-span-2">
                    <div className="bg-gray-900 p-6 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-bold text-white mb-6">My Existing Batches</h2>
                        {status === 'loading' && <p>Loading batches...</p>}
                        <div className="space-y-4">
                            {batches.length > 0 ? batches.map(batch => (
                                <div key={batch.$id} className="bg-gray-800 p-4 rounded-lg flex justify-between items-center border-l-4 border-gray-700">
                                    <div>
                                        <h3 className="font-bold text-lg text-white">{batch.title}</h3>
                                        <p className="text-sm text-gray-400">{batch.subject} • {batch.seatsFilled || 0}/{batch.seatsTotal} seats filled</p>
                                        <p className="font-semibold text-[#D4AF37]">₹{batch.price}</p>
                                    </div>
                                    <button onClick={() => handleDelete(batch.$id)} className="text-gray-500 hover:text-red-500 transition-colors">
                                        <FaTrash />
                                    </button>
                                </div>
                            )) : (
                                <p className="text-gray-500">You have not created any group batches yet.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManageBatchesPage;