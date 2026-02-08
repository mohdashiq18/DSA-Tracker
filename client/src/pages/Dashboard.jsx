import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { useAlert } from '../context/AlertContext';
import { PageLoader } from '../components/Loader';
import '../App.css'; // Ensure global styles are applied

const Dashboard = () => {
    const [topics, setTopics] = useState([]);
    const [completedProblems, setCompletedProblems] = useState([]);
    const [expandedTopic, setExpandedTopic] = useState(null); // Track which topic is expanded
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);
    const { showAlert } = useAlert();

    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const topicsRes = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/topics`);
                setTopics(topicsRes.data);

                if (user) {
                    const userRes = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/user/progress`);
                    setCompletedProblems(userRes.data);
                }
            } catch (err) {
                console.error(err);
                showAlert('Failed to fetch dashboard data', 'error');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [user]);

    const toggleTopic = (topicId) => {
        if (expandedTopic === topicId) {
            setExpandedTopic(null);
        } else {
            setExpandedTopic(topicId);
        }
    };

    const handleCheckboxChange = async (problemId) => {
        try {
            const isCompleted = completedProblems.includes(problemId);
            const newStatus = !isCompleted;

            if (newStatus) {
                setCompletedProblems([...completedProblems, problemId]);
            } else {
                setCompletedProblems(completedProblems.filter(id => id !== problemId));
            }

            await axios.put(`${import.meta.env.VITE_API_BASE_URL}/api/user/progress`, {
                problemId,
                isCompleted: newStatus
            });

        } catch (err) {
            console.error(err);
            showAlert('Failed to update progress', 'error');
        }
    };

    const isTopicCompleted = (topic) => {
        if (!topic.problems || topic.problems.length === 0) return false;
        return topic.problems.every(p => completedProblems.includes(p._id));
    };

    // Filter Logic
    const filteredTopics = topics.map(topic => {
        const query = searchQuery.toLowerCase().trim();
        if (!query) return topic;

        const matchesTopicTitle = topic.title.toLowerCase().includes(query);
        const matchingProblems = topic.problems.filter(p =>
            p.title.toLowerCase().includes(query)
        );

        if (matchesTopicTitle) {
            return topic; // Show all problems if topic matches
        }

        if (matchingProblems.length > 0) {
            return { ...topic, problems: matchingProblems };
        }

        return null;
    }).filter(Boolean); // Remove nulls

    if (loading) {
        return <PageLoader />;
    }

    return (
        <div className="dashboard-container">
            <div className="dashboard-header mb-5">
                <div>
                    <h1 className="dashboard-title">Topics</h1>
                    <p className="dashboard-subtitle">Explore these exciting topics!</p>
                </div>

                {/* Search Bar */}
                <div className="search-container">
                    <div className="search-wrapper">
                        <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                        <input
                            type="text"
                            placeholder="Search topics or problems..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="search-input"
                        />
                    </div>
                </div>
            </div>

            <div className="accordion-wrapper">
                {filteredTopics.length > 0 ? (
                    filteredTopics.map(topic => {
                        const isCompleted = isTopicCompleted(topic);
                        // Auto-expand if searching, otherwise stick to manual toggle
                        const isExpanded = searchQuery ? true : expandedTopic === topic._id;

                        return (
                            <div key={topic._id} className="accordion-item">
                                <div
                                    className="accordion-header"
                                    onClick={() => toggleTopic(topic._id)}
                                >
                                    <div className="d-flex align-items-center gap-2">
                                        <span className="accordion-title">{topic.title}</span>
                                        <span className={`status-badge ${isCompleted ? 'badge-done' : 'badge-pending'}`}>
                                            {isCompleted ? 'Done' : 'Pending'}
                                        </span>
                                    </div>
                                    <span className={`accordion-icon ${isExpanded ? 'rotate' : ''}`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="6 9 12 15 18 9"></polyline>
                                        </svg>
                                    </span>
                                </div>

                                {isExpanded && (
                                    <div className="accordion-content">
                                        <h3 className="sub-topics-title">Problems</h3>

                                        <div className="table-responsive">
                                            <table className="problems-table">
                                                <thead>
                                                    <tr>
                                                        <th style={{ width: '30%' }}>Name</th>
                                                        <th>LeetCode Link</th>
                                                        <th>YouTube Link</th>
                                                        <th>Article Link</th>
                                                        <th>Level</th>
                                                        <th>Status</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {topic.problems.map(problem => {
                                                        const isProbCompleted = completedProblems.includes(problem._id);

                                                        return (
                                                            <tr key={problem._id} className={isProbCompleted ? 'row-completed' : ''}>
                                                                <td>
                                                                    <label className="checkbox-wrapper">
                                                                        <input
                                                                            type="checkbox"
                                                                            checked={isProbCompleted}
                                                                            onChange={() => handleCheckboxChange(problem._id)}
                                                                            className="hidden-checkbox"
                                                                        />
                                                                        <span className="custom-checkbox">
                                                                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                                                <polyline points="20 6 9 17 4 12"></polyline>
                                                                            </svg>
                                                                        </span>
                                                                        <span className="problem-title">{problem.title}</span>
                                                                    </label>
                                                                </td>

                                                                <td>
                                                                    {problem.leetcodeLink && (
                                                                        <a href={problem.leetcodeLink} target="_blank" rel="noopener noreferrer" className="link-text">Practise</a>
                                                                    )}
                                                                </td>
                                                                <td>
                                                                    {problem.youtubeLink && (
                                                                        <a href={problem.youtubeLink} target="_blank" rel="noopener noreferrer" className="link-text">Watch</a>
                                                                    )}
                                                                </td>
                                                                <td>
                                                                    {problem.articleLink && (
                                                                        <a href={problem.articleLink} target="_blank" rel="noopener noreferrer" className="link-text">Read</a>
                                                                    )}
                                                                </td>
                                                                <td>
                                                                    <span className={`difficulty-badge ${problem.difficulty}`}>
                                                                        {problem.difficulty.toUpperCase()}
                                                                    </span>
                                                                </td>
                                                                <td>
                                                                    <span className={`status-badge ${isProbCompleted ? 'badge-done' : 'badge-pending'}`}>
                                                                        {isProbCompleted ? 'Done' : 'Pending'}
                                                                    </span>
                                                                </td>
                                                            </tr>
                                                        );
                                                    })}
                                                    {topic.problems.length === 0 && (
                                                        <tr>
                                                            <td colSpan="6" className="text-center">No matching problems found.</td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })
                ) : (
                    <div className="text-center text-muted mt-4">
                        <p>No results found for "{searchQuery}"</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
