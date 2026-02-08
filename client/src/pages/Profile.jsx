import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import { useAlert } from '../context/AlertContext';
import { PulseLoader } from '../components/Loader';

const Profile = () => {
    const { user, logout } = useContext(AuthContext);
    const { showAlert } = useAlert();
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    if (!user) return <div>Loading...</div>;

    return (
        <div className="profile-page">
            <h1 className="text-center">My Profile</h1>
            <div className="auth-container" style={{ margin: '2rem auto', maxWidth: '500px' }}>
                <div className="form-group">
                    <label>Name</label>
                    <div style={{ padding: '0.75rem', background: '#f7fafc', borderRadius: '8px', border: '1px solid #edf2f7' }}>
                        {user.name}
                    </div>
                </div>
                <div className="form-group">
                    <label>Email</label>
                    <div style={{ padding: '0.75rem', background: '#f7fafc', borderRadius: '8px', border: '1px solid #edf2f7' }}>
                        {user.email}
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    className="btn btn-danger w-full flex items-center justify-center gap-2"
                >
                    {isLoggingOut ? <PulseLoader className="invert opacity-50" /> : 'Logout'}
                </button>
            </div>
        </div>
    );
};

export default Profile;
