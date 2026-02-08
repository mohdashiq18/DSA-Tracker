import { useState, useEffect } from 'react';
import axios from 'axios';
import Modal from '../components/Modal';
import { useAlert } from '../context/AlertContext';
import { PageLoader } from '../components/Loader';

const ManageProblems = () => {
    const [problems, setProblems] = useState([]);
    const [topics, setTopics] = useState([]); // For dropdown
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProblem, setEditingProblem] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        topic: '',
        difficulty: 'Easy',
        leetcodeLink: '',
        youtubeLink: '',
        articleLink: ''
    });
    const { showAlert } = useAlert();

    useEffect(() => {
        fetchProblems();
        fetchTopics();
    }, []);

    const getAuthHeaders = () => {
        const token = localStorage.getItem('token');
        return {
            headers: { 'x-auth-token': token }
        };
    };

    const fetchProblems = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/topics/problems/all`);
            setProblems(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching problems:', err);
            setLoading(false);
        }
    };

    const fetchTopics = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/topics`);
            setTopics(res.data);
        } catch (err) {
            console.error('Error fetching topics:', err);
        }
    };

    const handleOpenModal = (problem = null) => {
        if (problem) {
            setEditingProblem(problem);
            setFormData({
                title: problem.title,
                topic: problem.topic,
                difficulty: problem.difficulty,
                leetcodeLink: problem.leetcodeLink || '',
                youtubeLink: problem.youtubeLink || '',
                articleLink: problem.articleLink || ''
            });
        } else {
            setEditingProblem(null);
            setFormData({
                title: '',
                topic: topics.length > 0 ? topics[0].title : '', // Default to first topic
                difficulty: 'Easy',
                leetcodeLink: '',
                youtubeLink: '',
                articleLink: ''
            });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingProblem(null);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = getAuthHeaders();
            if (editingProblem) {
                // Edit
                await axios.put(`${import.meta.env.VITE_API_BASE_URL}/api/topics/problems/${editingProblem._id}`, formData, config);
            } else {
                // Add
                await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/topics/problems`, formData, config);
            }
            fetchProblems();
            handleCloseModal();
            showAlert(`Problem ${editingProblem ? 'updated' : 'created'} successfully!`, 'success');
        } catch (err) {
            console.error('Error saving problem:', err);
            showAlert(`Failed to save problem: ${err.response?.data?.msg || err.message}`, 'error');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this problem?')) {
            try {
                await axios.delete(`${import.meta.env.VITE_API_BASE_URL}/api/topics/problems/${id}`, getAuthHeaders());
                fetchProblems();
                showAlert('Problem deleted successfully!', 'success');
            } catch (err) {
                console.error('Error deleting problem:', err);
                showAlert('Failed to delete problem', 'error');
            }
        }
    };

    if (loading) return <PageLoader />;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">Manage Problems</h1>
                    <p className="text-slate-500 font-medium">Curate and refine your coding challenge library.</p>
                </div>
                <button
                    onClick={() => { setEditingProblem(null); setFormData({ title: '', topic: topics.length > 0 ? topics[0].title : '', difficulty: 'Easy', leetcodeLink: '', youtubeLink: '', articleLink: '' }); setIsModalOpen(true); }}
                    className="btn-primary w-full sm:w-auto justify-center"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    New Problem
                </button>
            </header>

            <div className="card-premium p-0 overflow-hidden border-none shadow-xl shadow-slate-200/50">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-100">
                        <thead className="bg-slate-50/50">
                            <tr>
                                <th className="px-8 py-5 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Problem Details</th>
                                <th className="px-8 py-5 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Topic</th>
                                <th className="px-8 py-5 text-center text-xs font-bold text-slate-400 uppercase tracking-widest">Level</th>
                                <th className="px-8 py-5 text-right text-xs font-bold text-slate-400 uppercase tracking-widest">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {problems.map((problem) => (
                                <tr key={problem._id} className="hover:bg-slate-50/80 transition-colors group">
                                    <td className="px-4 py-6 md:px-8">
                                        <div className="flex flex-col max-w-[200px] sm:max-w-none">
                                            <span className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors line-clamp-1">{problem.title}</span>
                                            <div className="flex gap-4 mt-1 overflow-x-auto no-scrollbar">
                                                {problem.leetcodeLink && <a href={problem.leetcodeLink} target="_blank" rel="noopener noreferrer" className="text-[10px] font-black uppercase text-indigo-500 hover:text-indigo-700 whitespace-nowrap">Practice &rarr;</a>}
                                                {problem.youtubeLink && <a href={problem.youtubeLink} target="_blank" rel="noopener noreferrer" className="text-[10px] font-black uppercase text-rose-500 hover:text-rose-700 whitespace-nowrap">Watch &rarr;</a>}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-6 md:px-8">
                                        <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-wider">{problem.topic}</span>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${problem.difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-700' :
                                            problem.difficulty === 'Medium' ? 'bg-amber-100 text-amber-700' :
                                                'bg-rose-100 text-rose-700'
                                            }`}>
                                            {problem.difficulty}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex justify-end gap-3">
                                            <button
                                                onClick={() => handleOpenModal(problem)}
                                                className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all duration-300"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                </svg>
                                            </button>
                                            <button
                                                onClick={() => handleDelete(problem._id)}
                                                className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all duration-300"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 2 0 00-1 1v3M4 7h16" />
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
                onClose={() => { setIsModalOpen(false); setEditingProblem(null); }} // Clear editingProblem on close
                title={editingProblem ? 'Refine Problem' : 'Add New Challenge'}
            >
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Title</label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none font-medium"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Topic</label>
                            <select
                                name="topic"
                                value={formData.topic}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none font-medium bg-white"
                                required
                            >
                                <option value="">Select Topic</option>
                                {topics.map(t => <option key={t._id} value={t.title}>{t.title}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Difficulty</label>
                            <select
                                name="difficulty"
                                value={formData.difficulty}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none font-medium bg-white"
                            >
                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5 uppercase tracking-wide">LeetCode URL</label>
                            <input type="text" name="leetcodeLink" value={formData.leetcodeLink} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none font-medium" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5 uppercase tracking-wide">YouTube URL</label>
                            <input type="text" name="youtubeLink" value={formData.youtubeLink} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none font-medium" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5 uppercase tracking-wide">Article URL</label>
                            <input type="text" name="articleLink" value={formData.articleLink} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none font-medium" />
                        </div>
                    </div>

                    <div className="flex gap-3 pt-6">
                        <button type="button" onClick={() => { setIsModalOpen(false); setEditingProblem(null); }} className="flex-1 px-6 py-3 rounded-xl font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 transition-all duration-300">
                            Cancel
                        </button>
                        <button type="submit" className="flex-[2] btn-primary justify-center">
                            {editingProblem ? 'Save Changes' : 'Add Problem'}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default ManageProblems;
