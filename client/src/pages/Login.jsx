import { useState, useContext, useEffect } from 'react';
import AuthContext from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { useAlert } from '../context/AlertContext';
import { PulseLoader } from '../components/Loader';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const { login, isAuthenticated } = useContext(AuthContext);
    const { showAlert } = useAlert();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const { email, password } = formData;

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        setLoading(true);
        try {
            const result = await login(email, password);
            if (result && result.success) {
                showAlert('Welcome back!', 'success');
            }
        } catch (err) {
            console.error('Login failed', err);
            showAlert(err.response?.data?.msg || 'Login failed', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <h1>Login</h1>
            <form onSubmit={onSubmit}>
                <div className="form-group">
                    <label>Email</label>
                    <input type="email" name="email" value={email} onChange={onChange} required />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" name="password" value={password} onChange={onChange} required />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary w-full flex items-center justify-center gap-2 h-11"
                >
                    {loading ? <PulseLoader className="invert opacity-50" /> : 'Login'}
                </button>
            </form>
            <p style={{ marginTop: '1rem', textAlign: 'center' }}>
                Don't have an account? <Link to="/register" style={{ color: '#3182ce' }}>Register</Link>
            </p>
        </div>
    );
};

export default Login;
