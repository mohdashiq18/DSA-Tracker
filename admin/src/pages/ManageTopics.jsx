import { useState, useEffect } from 'react';
import axios from 'axios';
import Modal from '../components/Modal';
import { useAlert } from '../context/AlertContext';
import { PageLoader } from '../components/Loader';

const ManageTopics = () => {
    const [topics, setTopics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTopic, setEditingTopic] = useState(null); // null for add, object for edit
    const [formData, setFormData] = useState({ title: '', description: '' });
    const { showAlert } = useAlert();

    useEffect(() => {
        fetchTopics();
    }, []);

    const getAuthHeaders = () => {
        const token = localStorage.getItem('token');
        return {
            headers: {
                'x-auth-token': token
            }
        };
    };

    const fetchTopics = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/topics`, getAuthHeaders());
            setTopics(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching topics:', err);
            setLoading(false);
        }
    };

    const handleOpenModal = (topic = null) => {
        if (topic) {
            setEditingTopic(topic);
            setFormData({ title: topic.title, description: topic.description });
        } else {
            setEditingTopic(null);
            setFormData({ title: '', description: '' });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingTopic(null);
        setFormData({ title: '', description: '' });
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = getAuthHeaders();
            if (editingTopic) {
                // Edit
                await axios.put(`${import.meta.env.VITE_API_BASE_URL}/api/topics/${editingTopic._id}`, formData, config);
            } else {
                // Add
                await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/topics`, formData, config);
            }
            fetchTopics();
            handleCloseModal();
            showAlert(`Topic ${editingTopic ? 'updated' : 'created'} successfully!`, 'success');
        } catch (err) {
            console.error('Error saving topic:', err);
            showAlert(`Failed to save topic: ${err.response?.data?.msg || err.message}`, 'error');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this topic? This action cannot be undone.')) {
            try {
                await axios.delete(`${import.meta.env.VITE_API_BASE_URL}/api/topics/${id}`, getAuthHeaders());
                fetchTopics();
                showAlert('Topic deleted successfully!', 'success');
            } catch (err) {
                console.error('Error deleting topic:', err);
                showAlert(`Failed to delete topic: ${err.response?.data?.msg || err.message}`, 'error');
            }
        }
    };

    if (loading) return <PageLoader />;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">Manage Topics</h1>
                    <p className="text-slate-500 font-medium">Create and organize your course topics here.</p>
                </div>
                <button
                    onClick={() => { setEditingTopic(null); setFormData({ title: '', description: '' }); setIsModalOpen(true); }}
                    className="btn-primary w-full sm:w-auto justify-center"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    New Topic
                </button>
            </header>

            <div className="card-premium p-0 overflow-hidden border-none shadow-xl shadow-slate-200/50">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-100">
                        <thead className="bg-slate-50/50">
                            <tr>
                                <th className="px-8 py-5 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Topic Details</th>
                                <th className="px-8 py-5 text-right text-xs font-bold text-slate-400 uppercase tracking-widest">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {topics.map((topic) => (
                                <tr key={topic._id} className="hover:bg-slate-50/80 transition-colors group">
                                    <td className="px-4 py-6 md:px-8">
                                        <div className="flex flex-col">
                                            <span className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{topic.title}</span>
                                            <span className="text-sm text-slate-500 line-clamp-1">{topic.description}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-6 md:px-8 text-right">
                                        <div className="flex justify-end gap-3">
                                            <button
                                                onClick={() => handleOpenModal(topic)}
                                                className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all duration-300"
                                                title="Edit Topic"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                </svg>
                                            </button>
                                            <button
                                                onClick={() => handleDelete(topic._id)}
                                                className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all duration-300"
                                                title="Delete Topic"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingTopic ? 'Refine Topic' : 'Create New Topic'}
            >
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Topic Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all duration-300 outline-none placeholder:text-slate-400 font-medium"
                            placeholder="e.g., Dynamic Programming"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all duration-300 outline-none placeholder:text-slate-400 font-medium resize-none"
                            placeholder="Briefly describe what this topic covers..."
                        />
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="flex-1 px-6 py-3 rounded-xl font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 transition-all duration-300"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-[2] btn-primary justify-center"
                        >
                            {editingTopic ? 'Save Changes' : 'Create Topic'}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default ManageTopics;
