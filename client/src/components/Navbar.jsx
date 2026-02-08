import { useContext, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { isAuthenticated, user, logout } = useContext(AuthContext);
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    if (!isAuthenticated) return null;

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <div className="navbar-container">
            <nav className="navbar-floating">
                <div className="navbar-content">
                    {/* Logo Section */}
                    <div className="navbar-brand">
                        <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
                            <span className="brand-logo">DT</span>
                            <span className="brand-text">DSA Tracker</span>
                        </Link>
                    </div>

                    {/* Desktop Center Navigation */}
                    <div className="navbar-center desktop-only">
                        <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
                            Topic
                        </Link>
                        <Link to="/progress" className={`nav-link ${location.pathname === '/progress' ? 'active' : ''}`}>
                            Progress
                        </Link>
                    </div>

                    {/* Desktop Right Actions */}
                    <div className="navbar-actions desktop-only">
                        <div className="divider"></div>
                        <div className="profile-dropdown-container">
                            <div className="user-avatar">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>
                            <div className="profile-dropdown">
                                <div className="dropdown-header">
                                    <span className="dropdown-label">SIGNED IN AS</span>
                                    <span className="dropdown-username">{user?.name}</span>
                                </div>
                                <div className="dropdown-divider"></div>
                                <button onClick={logout} className="dropdown-item logout-btn">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                                        <polyline points="16 17 21 12 16 7"></polyline>
                                        <line x1="21" y1="12" x2="9" y2="12"></line>
                                    </svg>
                                    Logout
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Hamburger */}
                    <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            {isMobileMenuOpen ? (
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                            ) : (
                                <line x1="3" y1="12" x2="21" y2="12"></line>
                            )}
                            {isMobileMenuOpen ? (
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            ) : (
                                <>
                                    <line x1="3" y1="6" x2="21" y2="6"></line>
                                    <line x1="3" y1="18" x2="21" y2="18"></line>
                                </>
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu Dropdown */}
                {isMobileMenuOpen && (
                    <div className="mobile-menu">
                        <Link to="/" className={`mobile-nav-link ${location.pathname === '/' ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
                            Topic
                        </Link>
                        <Link to="/progress" className={`mobile-nav-link ${location.pathname === '/progress' ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
                            Progress
                        </Link>
                        <div className="mobile-divider"></div>
                        <div className="mobile-profile">
                            <div className="user-avatar small">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>
                            <span className="mobile-username">{user?.name}</span>
                        </div>
                        <button onClick={logout} className="mobile-logout-btn">
                            Logout
                        </button>
                    </div>
                )}
            </nav>
        </div>
    );
};

export default Navbar;
