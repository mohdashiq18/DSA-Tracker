import { useState, useContext } from 'react';
import AuthContext from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { useAlert } from '../context/AlertContext';
import { PulseLoader } from '../components/Loader';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const { register, isAuthenticated } = useContext(AuthContext);
    const { showAlert } = useAlert();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const { name, email, password } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        setLoading(true);
        try {
            const result = await register(name, email, password);
            if (result && result.success) {
                showAlert('Account created successfully!', 'success');
            }
        } catch (err) {
            console.error('Registration failed', err);
            showAlert(err.response?.data?.msg || 'Registration failed', 'error');
        } finally {
            setLoading(false);
        }
    };

    if (isAuthenticated) {
        return navigate('/');
    }

    return (
        <div className="auth-container">
            <h1>Register</h1>
            <form onSubmit={onSubmit}>
                <div className="form-group">
                    <label>Name</label>
                    <input type="text" name="name" value={name} onChange={onChange} required />
                </div>
                <div className="form-group">
                    <label>Email</label>
                    <input type="email" name="email" value={email} onChange={onChange} required />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" name="password" value={password} onChange={onChange} required minLength="6" />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary w-full flex items-center justify-center gap-2 h-11"
                >
                    {loading ? <PulseLoader className="invert opacity-50" /> : 'Register'}
                </button>
            </form>
            <p style={{ marginTop: '1rem', textAlign: 'center' }}>
                Already have an account? <Link to="/login" style={{ color: '#3182ce' }}>Login</Link>
            </p>
        </div>
    );
};

export default Register;
