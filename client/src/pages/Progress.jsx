import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useAlert } from '../context/AlertContext';
import { PageLoader } from '../components/Loader';
import AuthContext from '../context/AuthContext';

const Progress = () => {
    const [topics, setTopics] = useState([]);
    const [completedProblems, setCompletedProblems] = useState([]);
    const [userProgress, setUserProgress] = useState(null); // New state
    const [loading, setLoading] = useState(true); // New state
    const { showAlert } = useAlert(); // New
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true); // Set loading to true
                const topicsRes = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/topics`);
                setTopics(topicsRes.data);

                const progressRes = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/user/progress`);
                setCompletedProblems(progressRes.data);
            } catch (err) {
                console.error(err);
                showAlert('Failed to fetch progress stats', 'error'); // Show alert on error
            } finally {
                setLoading(false); // Set loading to false regardless of success or failure
            }
        };

        if (user) {
            fetchData();
        } else {
            setLoading(false); // If no user, stop loading
        }
    }, [user, showAlert]); // Add showAlert to dependency array

    // Calculate stats
    let totalProblems = 0;
    let easyTotal = 0, mediumTotal = 0, hardTotal = 0;
    let easySolved = 0, mediumSolved = 0, hardSolved = 0;

    topics.forEach(topic => {
        topic.problems.forEach(problem => {
            totalProblems++;

            const isSolved = completedProblems.includes(problem._id);
            const difficulty = problem.difficulty; // Assuming 'Easy', 'Medium', 'Hard'

            if (difficulty === 'Easy') {
                easyTotal++;
                if (isSolved) easySolved++;
            } else if (difficulty === 'Medium') {
                mediumTotal++;
                if (isSolved) mediumSolved++;
            } else if (difficulty === 'Hard') {
                hardTotal++;
                if (isSolved) hardSolved++;
            }
        });
    });

    const totalCompleted = completedProblems.length;
    const percentage = totalProblems > 0 ? Math.round((totalCompleted / totalProblems) * 100) : 0;

    if (loading) return <PageLoader />; // Conditional render for loading state

    return (
        <div className="progress-container">
            <div className="dashboard-header mb-5">
                <div>
                    <h1 className="dashboard-title">Your Progress</h1>
                    <p className="dashboard-subtitle">Track your journey to mastery!</p>
                </div>
            </div>

            {/* Top Stats Grid */}
            <div className="stats-grid">
                <div className="stat-card">
                    <span className="stat-value">{percentage}%</span>
                    <span className="stat-label">Total Completion</span>
                </div>
                <div className="stat-card">
                    <span className="stat-value">{totalCompleted}</span>
                    <span className="stat-label">Problems Solved</span>
                </div>
                <div className="stat-card">
                    <span className="stat-value green">{totalProblems}</span>
                    <span className="stat-label">Total Problems</span>
                </div>
            </div>

            {/* Difficulty Breakdown */}
            <div className="difficulty-breakdown mb-5">
                <h2 className="sub-topics-title">Difficulty Breakdown</h2>
                <div className="stats-grid">
                    {/* Easy */}
                    <div className="topic-progress-card">
                        <div className="topic-header">
                            <span className="topic-name" style={{ color: '#059669' }}>Easy</span>
                            <span className="topic-stats">
                                {easySolved} / {easyTotal} ({easyTotal > 0 ? Math.round((easySolved / easyTotal) * 100) : 0}%)
                            </span>
                        </div>
                        <div className="progress-bar-bg">
                            <div
                                className="progress-bar-fill"
                                style={{
                                    width: `${easyTotal > 0 ? (easySolved / easyTotal) * 100 : 0}%`,
                                    background: '#10b981'
                                }}
                            ></div>
                        </div>
                    </div>

                    {/* Medium */}
                    <div className="topic-progress-card">
                        <div className="topic-header">
                            <span className="topic-name" style={{ color: '#d97706' }}>Medium</span>
                            <span className="topic-stats">
                                {mediumSolved} / {mediumTotal} ({mediumTotal > 0 ? Math.round((mediumSolved / mediumTotal) * 100) : 0}%)
                            </span>
                        </div>
                        <div className="progress-bar-bg">
                            <div
                                className="progress-bar-fill"
                                style={{
                                    width: `${mediumTotal > 0 ? (mediumSolved / mediumTotal) * 100 : 0}%`,
                                    background: '#f59e0b'
                                }}
                            ></div>
                        </div>
                    </div>

                    {/* Hard */}
                    <div className="topic-progress-card">
                        <div className="topic-header">
                            <span className="topic-name" style={{ color: '#dc2626' }}>Hard</span>
                            <span className="topic-stats">
                                {hardSolved} / {hardTotal} ({hardTotal > 0 ? Math.round((hardSolved / hardTotal) * 100) : 0}%)
                            </span>
                        </div>
                        <div className="progress-bar-bg">
                            <div
                                className="progress-bar-fill"
                                style={{
                                    width: `${hardTotal > 0 ? (hardSolved / hardTotal) * 100 : 0}%`,
                                    background: '#ef4444'
                                }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Topic Breakdown */}
            <div className="topic-breakdown">
                <h2 className="sub-topics-title mb-5">Topic Breakdown</h2>

                <div className="topics-grid">
                    {topics.map(topic => {
                        const topicProblems = topic.problems;
                        const topicCompleted = topicProblems.filter(p => completedProblems.includes(p._id)).length;
                        const topicTotal = topicProblems.length;
                        const topicPercentage = topicTotal > 0 ? Math.round((topicCompleted / topicTotal) * 100) : 0;
                        const isComplete = topicPercentage === 100;

                        return (
                            <div key={topic._id} className="topic-progress-card">
                                <div className="topic-header">
                                    <span className="topic-name">{topic.title}</span>
                                    <span className="topic-stats">
                                        {topicCompleted} / {topicTotal} Solved
                                    </span>
                                </div>
                                <div className="progress-bar-bg">
                                    <div
                                        className={`progress-bar-fill ${isComplete ? 'complete' : ''}`}
                                        style={{ width: `${topicPercentage}%` }}
                                    ></div>
                                </div>
                            </div>
                        );
                    })}
                    {topics.length === 0 && (
                        <p className="text-center text-muted">No topics found to display progress.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Progress;
