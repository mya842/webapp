/**
 * Portfolio WebApp - React SPA
 * Pages: Home, About Me, My Design & Student Journey, Contact, Owner
 * Backend API: Configure API_URL in utils.js
 */

const { useState, useEffect, useRef, createContext, useContext } = React;

const PROFILE_BIO = "Hello, my name is Mya, a passionate graphic designer with a strong focus on creating visually compelling and functional designs. I enjoy transforming ideas into creative solutions that communicate clearly and leave a lasting impression.";
const PROFILE_SKILLS = ["Branding and Identity Design: Crafting logos, brand guidelines, and cohesive visual identities.", "Print Design: Designing posters, brochures, business cards, and other marketing materials.", "Digital Design: Creating social media graphics, web banners, and digital ads.", "UI/UX Basics: Designing clean and user-friendly interfaces with attention to detail.", "Illustration: Producing custom illustrations to enhance projects.", "Software Proficiency: Skilled in Adobe Photoshop, Illustrator, InDesign, and Figma.", "Creative Problem-Solving: Ability to adapt designs to meet client needs and project goals."];
const PROFILE_CLOSING = "I am dedicated to continuous learning, staying updated with design trends, and delivering work that balances creativity with functionality.";

// ==================== ICONS ====================
const Icons = {
    Menu: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('path', { d: 'M3 12h18M3 6h18M3 18h18' })
    ),
    Close: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('path', { d: 'M18 6L6 18M6 6l12 12' })
    ),
    Home: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('path', { d: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z' }),
        React.createElement('path', { d: 'M9 22V12h6v10' })
    ),
    User: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('path', { d: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2' }),
        React.createElement('circle', { cx: 12, cy: 7, r: 4 })
    ),
    Image: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }),
        React.createElement('circle', { cx: 8.5, cy: 8.5, r: 1.5 }),
        React.createElement('path', { d: 'M21 15l-5-5L5 21' })
    ),
    Chat: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
        React.createElement('path', { d: 'M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z' }),
        React.createElement('path', { d: 'M8 10h8' }),
        React.createElement('path', { d: 'M8 13h5' })
    ),
    Mail: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('path', { d: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z' }),
        React.createElement('path', { d: 'M22 6l-10 7L2 6' })
    ),
    Lock: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('rect', { x: 3, y: 11, width: 18, height: 11, rx: 2 }),
        React.createElement('path', { d: 'M7 11V7a5 5 0 0110 0v4' })
    ),
    Upload: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('path', { d: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4' }),
        React.createElement('path', { d: 'M17 8l-5-5-5 5' }),
        React.createElement('path', { d: 'M12 3v12' })
    ),
    Trash: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('path', { d: 'M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2' })
    ),
    Edit: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('path', { d: 'M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7' }),
        React.createElement('path', { d: 'M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z' })
    ),
    Phone: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('path', { d: 'M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z' })
    ),
    Instagram: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('rect', { x: 2, y: 2, width: 20, height: 20, rx: 5 }),
        React.createElement('path', { d: 'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z' }),
        React.createElement('line', { x1: 17.5, y1: 6.5, x2: 17.51, y2: 6.5 })
    ),
    Linkedin: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('path', { d: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z' }),
        React.createElement('rect', { x: 2, y: 9, width: 4, height: 12 }),
        React.createElement('circle', { cx: 4, cy: 4, r: 2 })
    ),
    Twitter: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('path', { d: 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z' })
    ),
    LogOut: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('path', { d: 'M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4' }),
        React.createElement('path', { d: 'M16 17l5-5-5-5' }),
        React.createElement('path', { d: 'M21 12H9' })
    ),
    Plus: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('line', { x1: 12, y1: 5, x2: 12, y2: 19 }),
        React.createElement('line', { x1: 5, y1: 12, x2: 19, y2: 12 })
    ),
    Settings: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('circle', { cx: 12, cy: 12, r: 3 }),
        React.createElement('path', { d: 'M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z' })
    ),
    Facebook: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('path', { d: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' })
    ),
    TikTok: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
        React.createElement('path', { d: 'M14 3c.7 3.4 2.8 5.5 6 6' }),
        React.createElement('path', { d: 'M14 3v12.5a4.5 4.5 0 11-4.5-4.5' })
    ),
    Telegram: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('path', { d: 'M22 3L11 13' }),
        React.createElement('path', { d: 'M22 3l-7 18-4-8-8-4z' })
    ),
    Discord: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
        React.createElement('path', { d: 'M7 7c2-1 8-1 10 0 1 3 1 7 0 10-2 1-8 1-10 0-1-3-1-7 0-10z' }),
        React.createElement('path', { d: 'M9 10h.01M15 10h.01M8 15c2 1 6 1 8 0' })
    ),
    X: () => React.createElement('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
        React.createElement('path', { d: 'M4 4l16 16' }),
        React.createElement('path', { d: 'M20 4L4 20' })
    )
};

const SOCIAL_LINK_DEFS = [
    { key: 'instagram', label: 'Instagram URL', icon: Icons.Instagram },
    { key: 'linkedin', label: 'LinkedIn URL', icon: Icons.Linkedin },
    { key: 'facebook', label: 'Facebook URL', icon: Icons.Facebook },
    { key: 'tiktok', label: 'TikTok URL', icon: Icons.TikTok },
    { key: 'x', label: 'X URL', icon: Icons.X },
    { key: 'telegram', label: 'Telegram URL', icon: Icons.Telegram },
    { key: 'discord', label: 'Discord Server URL', icon: Icons.Discord }
];

function getDefaultSocialLinks() {
    return SOCIAL_LINK_DEFS.reduce((acc, item) => {
        acc[item.key] = '';
        return acc;
    }, {});
}

function normalizeSocialLinks(socialJson) {
    const normalized = { ...getDefaultSocialLinks(), ...(socialJson || {}) };
    if (!normalized.x && normalized.twitter) {
        normalized.x = normalized.twitter;
    }
    return normalized;
}

function normalizeContactInfo(info) {
    if (!info) return info;
    return { ...info, social_json: normalizeSocialLinks(info.social_json) };
}

const INBOX_LAST_SEEN_KEY = 'portfolio_owner_inbox_last_seen_at';

function normalizeInboxMessages(data) {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.items)) return data.items;
    if (Array.isArray(data?.results)) return data.results;
    if (Array.isArray(data?.data)) return data.data;
    return [];
}

function parseTimestamp(value) {
    const timestamp = Date.parse(value);
    return Number.isFinite(timestamp) ? timestamp : 0;
}

function readInboxLastSeenAt() {
    try {
        const raw = window.localStorage.getItem(INBOX_LAST_SEEN_KEY);
        return raw ? parseTimestamp(raw) : 0;
    } catch (error) {
        return 0;
    }
}

function writeInboxLastSeenAt(timestampMs) {
    try {
        window.localStorage.setItem(INBOX_LAST_SEEN_KEY, new Date(timestampMs).toISOString());
    } catch (error) {
        // Ignore storage failures (private browsing, quota, etc.)
    }
}

function getUnreadInboxCount(messages, seenAt = readInboxLastSeenAt()) {
    return (messages || []).filter(message => parseTimestamp(message.created_at) > seenAt).length;
}

function getLatestInboxTimestamp(messages) {
    return (messages || []).reduce((latest, message) => Math.max(latest, parseTimestamp(message.created_at)), 0);
}

function formatDimension(value) {
    const numeric = Number(value);
    return Number.isFinite(numeric) && numeric > 0 ? numeric : null;
}

// ==================== CONTEXT ====================
const AuthContext = createContext(null);

function AuthProvider({ children }) {
    const [isAuth, setIsAuth] = useState(false);
    
    useEffect(() => {
        // Check for existing session (in memory only)
        setIsAuth(window.isAuthenticated());
        
        const handleAuthExpired = () => {
            setIsAuth(false);
        };
        
        window.addEventListener('auth:expired', handleAuthExpired);
        
        return () => {
            window.removeEventListener('auth:expired', handleAuthExpired);
        };
    }, []);
    
    const login = async (password) => {
        await window.login(password);
        setIsAuth(true);
    };
    
    const logout = () => {
        window.logout();
        setIsAuth(false);
    };
    
    return React.createElement(AuthContext.Provider, { 
        value: { isAuth, login, logout } 
    }, children);
}

function useAuth() {
    return useContext(AuthContext);
}

// ==================== COMPONENTS ====================

// Loading Spinner
function Loading() {
    return React.createElement('div', { className: 'loading' },
        React.createElement('div', { className: 'spinner' })
    );
}

// Empty State
function EmptyState({ title, text }) {
    return React.createElement('div', { className: 'empty-state' },
        React.createElement('div', { className: 'empty-state-icon' },
            React.createElement(Icons.Image)
        ),
        React.createElement('h3', { className: 'empty-state-title' }, title),
        React.createElement('p', { className: 'empty-state-text' }, text)
    );
}

// Password Modal
function PasswordModal({ onClose, onSubmit, error, loading }) {
    const [password, setPassword] = useState('');
    const inputRef = useRef(null);
    
    useEffect(() => {
        inputRef.current?.focus();
    }, []);
    
    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(password);
    };
    
    const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
    };
    
    return React.createElement('div', { 
        className: 'modal-overlay',
        onClick: (e) => e.target === e.currentTarget && onClose()
    },
        React.createElement('div', { className: 'modal', onKeyDown: handleKeyDown },
            React.createElement('h2', { className: 'modal-title' }, 'Owner Login'),
            React.createElement('p', { className: 'modal-subtitle' }, 'Enter password to access the portfolio dashboard'),
            error && React.createElement('div', { className: 'modal-error' }, error),
            React.createElement('form', { onSubmit: handleSubmit },
                React.createElement('div', { className: 'form-group' },
                    React.createElement('label', { className: 'form-label' }, 'Password'),
                    React.createElement('input', {
                        ref: inputRef,
                        type: 'password',
                        className: 'form-input',
                        value: password,
                        onChange: (e) => setPassword(e.target.value),
                        placeholder: 'Enter password',
                        required: true
                    })
                ),
                React.createElement('button', { 
                    type: 'submit', 
                    className: 'btn btn-primary',
                    style: { width: '100%' },
                    disabled: loading
                }, loading ? 'Verifying...' : 'Login')
            )
        )
    );
}

// Navigation
function Navbar({ currentPage, onNavigate }) {
    const { isAuth, logout } = useAuth();
    
    const navItems = [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About Mya' },
        { id: 'journey', label: 'Portfolio Gallery' },
        { id: 'contact', label: 'Contact Mya' }
    ];
    
    return React.createElement('nav', { className: 'navbar' },
        React.createElement('div', { className: 'container navbar-content' },
            React.createElement('a', { 
                className: 'logo',
                onClick: () => onNavigate('home'),
                href: '#'
            }, 'Design', React.createElement('span', null, 'Port')),
            
            React.createElement('ul', { className: 'nav-links' },
                navItems.map(item =>
                    React.createElement('li', { key: item.id },
                        React.createElement('a', {
                            href: '#',
                            className: currentPage === item.id ? 'active' : '',
                            onClick: (e) => {
                                e.preventDefault();
                                onNavigate(item.id);
                            }
                        }, item.label)
                    )
                ),
                React.createElement('li', null,
                    isAuth 
                        ? React.createElement('a', {
                              href: '#',
                              onClick: (e) => {
                                  e.preventDefault();
                                  onNavigate('owner');
                              }
                          }, 'Owner')
                        : React.createElement('a', {
                              href: '#',
                              className: 'owner-link',
                              onClick: (e) => {
                                  e.preventDefault();
                                  onNavigate('owner');
                              }
                          }, 'Owner')
                )
            )
        )
    );
}

// Mobile Navigation
function MobileNav({ currentPage, onNavigate }) {
    const { isAuth } = useAuth();
    
    const navItems = [
        { id: 'home', label: 'Home', icon: Icons.Home },
        { id: 'about', label: 'About', icon: Icons.User },
        { id: 'journey', label: 'Work', icon: Icons.Image },
        { id: 'contact', label: 'Contact Mya', icon: Icons.Mail }
    ];
    
    return React.createElement('nav', { className: 'mobile-nav' },
        React.createElement('ul', { className: 'mobile-nav-links' },
            navItems.map(item =>
                React.createElement('li', { key: item.id },
                    React.createElement('a', {
                        href: '#',
                        className: currentPage === item.id ? 'active' : '',
                        onClick: (e) => {
                            e.preventDefault();
                            onNavigate(item.id);
                        }
                    },
                        React.createElement(item.icon),
                        item.label
                    )
                )
            ),
            React.createElement('li', null,
                React.createElement('a', {
                    href: '#',
                    onClick: (e) => {
                        e.preventDefault();
                        onNavigate('owner');
                    }
                },
                    React.createElement(Icons.Lock),
                    'Owner'
                )
            )
        )
    );
}

// Footer
function Footer() {
    return React.createElement('footer', { className: 'footer' },
        React.createElement('div', { className: 'container footer-content' },
            React.createElement('p', { className: 'footer-text' }, '© 2026 Mya Portfolio'),
            React.createElement('div', { className: 'footer-links' },
                React.createElement('a', { href: '#' }, 'Privacy'),
                React.createElement('a', { href: '#' }, 'Terms')
            )
        )
    );
}

// ==================== PAGES ====================

// Home Page
function PortfolioScene() {
    return React.createElement('div', { className: 'portfolio-scene', 'aria-hidden': true },
        React.createElement('div', { className: 'portfolio-scene-grid' }),
        React.createElement('div', { className: 'scene-orb scene-orb-one' }),
        React.createElement('div', { className: 'scene-orb scene-orb-two' }),
        React.createElement('div', { className: 'scene-focus-ring' }),
        React.createElement('div', { className: 'creative-tool creative-monitor' },
            React.createElement('div', { className: 'tool-shadow' }),
            React.createElement('div', { className: 'monitor-stand' }),
            React.createElement('div', { className: 'monitor-screen' },
                React.createElement('div', { className: 'monitor-artwork' },
                    React.createElement('span', { className: 'art-swatch art-swatch-a' }),
                    React.createElement('span', { className: 'art-swatch art-swatch-b' }),
                    React.createElement('span', { className: 'art-swatch art-swatch-c' }),
                    React.createElement('span', { className: 'art-swatch art-swatch-d' })
                )
            )
        ),
        React.createElement('div', { className: 'creative-tool creative-tablet' },
            React.createElement('div', { className: 'tool-shadow' }),
            React.createElement('div', { className: 'tablet-body' },
                React.createElement('div', { className: 'tablet-screen' }),
                React.createElement('div', { className: 'tablet-btn' })
            ),
            React.createElement('div', { className: 'stylus' })
        ),
        React.createElement('div', { className: 'creative-tool creative-camera' },
            React.createElement('div', { className: 'tool-shadow' }),
            React.createElement('div', { className: 'camera-lens' }),
            React.createElement('div', { className: 'camera-body' }),
            React.createElement('div', { className: 'camera-top' })
        ),
        React.createElement('div', { className: 'creative-tool creative-shape' },
            React.createElement('div', { className: 'shape-core' }),
            React.createElement('div', { className: 'shape-shimmer' })
        )
    );
}

function HomePage({ onNavigate }) {
    return React.createElement('section', { className: 'hero hero-minimal' },
        React.createElement('div', { className: 'container hero-minimal-grid' },
            React.createElement('div', { className: 'hero-copy' },
                React.createElement('p', { className: 'hero-kicker' }, 'Mya | Graphic Designer'),
                React.createElement('h1', { className: 'hero-title hero-title-minimal' },
                    'Creative design with purpose, clarity, and impact.'
                ),
                React.createElement('p', { className: 'hero-subtitle hero-subtitle-minimal' },
                    PROFILE_BIO
                ),
                React.createElement('div', { className: 'hero-actions' },
                    React.createElement('a', {
                        className: 'btn btn-primary hero-btn-primary',
                        href: '#',
                        onClick: (e) => {
                            e.preventDefault();
                            onNavigate('journey');
                        }
                    }, 'View Skills'),
                    React.createElement('a', {
                        className: 'btn btn-secondary hero-btn-secondary',
                        href: '#',
                        onClick: (e) => {
                            e.preventDefault();
                            onNavigate('contact');
                        }
                    }, 'Contact Mya')
                )
            ),
            React.createElement('div', { className: 'hero-visual' },
                React.createElement(PortfolioScene)
            )
        )
    );
}

// About Page
function AboutPage({ onNavigate }) {
    return React.createElement('section', { className: 'about-hero-page' },
        React.createElement('div', { className: 'about-hero-bg' },
            React.createElement('div', { className: 'about-hero-blur blur-left' }),
            React.createElement('div', { className: 'about-hero-blur blur-center' }),
            React.createElement('div', { className: 'about-hero-blur blur-right' }),
            React.createElement('div', { className: 'about-hero-circle' })
        ),
        React.createElement('div', { className: 'container about-hero-shell' },
            React.createElement('div', { className: 'about-hero-grid' },
                React.createElement('div', { className: 'about-hero-portrait-column' },
                    React.createElement('div', { className: 'about-float float-pen', 'aria-hidden': 'true' },
                        React.createElement('span', { className: 'pen-shaft' }),
                        React.createElement('span', { className: 'pen-tip' })
                    ),
                    React.createElement('div', { className: 'about-float float-cube', 'aria-hidden': 'true' }),
                    React.createElement('div', { className: 'about-float float-chat', 'aria-hidden': 'true' },
                        React.createElement('span', { className: 'chat-star' }, '★')
                    ),
                    React.createElement('div', { className: 'about-float-badges', 'aria-hidden': 'true' },
                        React.createElement('span', { className: 'about-badge badge-ai' }, 'AI'),
                        React.createElement('span', { className: 'about-badge badge-3d' }, '3D'),
                        React.createElement('span', { className: 'about-badge badge-brand' }, 'Brand')
                    ),
                    React.createElement('div', { className: 'about-avatar-wrap' },
                        React.createElement('div', { className: 'about-avatar-shadow' }),
                        React.createElement('div', { className: 'about-avatar' },
                            React.createElement('div', { className: 'avatar-head' },
                                React.createElement('div', { className: 'avatar-hair' }),
                                React.createElement('div', { className: 'avatar-face' },
                                    React.createElement('div', { className: 'avatar-glasses' },
                                        React.createElement('span', { className: 'glass left' }),
                                        React.createElement('span', { className: 'glass right' }),
                                        React.createElement('span', { className: 'bridge' })
                                    ),
                                    React.createElement('div', { className: 'avatar-eyebrow eyebrow-left' }),
                                    React.createElement('div', { className: 'avatar-eyebrow eyebrow-right' }),
                                    React.createElement('div', { className: 'avatar-nose' }),
                                    React.createElement('div', { className: 'avatar-mouth' }),
                                    React.createElement('div', { className: 'avatar-stubble' })
                                )
                            ),
                            React.createElement('div', { className: 'avatar-hoodie' },
                                React.createElement('div', { className: 'hoodie-neck' }),
                                React.createElement('div', { className: 'hoodie-string left' }),
                                React.createElement('div', { className: 'hoodie-string right' })
                            )
                        )
                    )
                ),
                React.createElement('div', { className: 'about-hero-copy' },
                    React.createElement('p', { className: 'about-kicker' }, 'About Mya'),
                    React.createElement('h1', { className: 'about-name' },
                        React.createElement('span', null, 'Mya')
                    ),
                    React.createElement('p', { className: 'about-role' }, 'Passionate Graphic Designer'),
                    React.createElement('p', { className: 'about-tagline' },
                        PROFILE_BIO
                    ),
                    React.createElement('div', { className: 'about-actions' },
                        React.createElement('a', {
                            className: 'btn about-btn about-btn-primary',
                            href: '#',
                            onClick: (e) => {
                                e.preventDefault();
                                onNavigate('journey');
                            }
                        }, 'See Skills'),
                        React.createElement('a', {
                            className: 'btn about-btn about-btn-secondary',
                            href: '#',
                            onClick: (e) => {
                                e.preventDefault();
                                onNavigate('contact');
                            }
                        }, 'Contact Mya')
                    ),
                    React.createElement('div', { className: 'about-note' },
                        PROFILE_CLOSING,
                        React.createElement('div', { style: { marginTop: 16 } },
                            React.createElement('strong', null, 'Skills and Expertise:'),
                            React.createElement('ul', { style: { marginTop: 8, paddingLeft: 20 } },
                                PROFILE_SKILLS.map((skill) => React.createElement('li', { key: skill }, skill))
                            )
                        )
                    )
                )
            )
        )
    );
}


function safeClamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}

function wrapIndex(index, total) {
    if (!total) return 0;
    return ((index % total) + total) % total;
}

function getMediaUrl(post) {
    return post?.media_path ? `${window.API_URL}/media/${post.media_path}` : null;
}

function getPosterUrl(post) {
    return post?.thumbnail_path ? `${window.API_URL}/media/${post.thumbnail_path}` : null;
}

function hasPostMedia(post) {
    return Boolean(post?.media_path);
}

function getPostMediaKind(post) {
    if (!hasPostMedia(post)) return 'text';
    return post.media_type === 'video' ? 'video' : 'image';
}

function getPostAccent(post) {
    const source = `${post?.id || ''}-${post?.title || ''}`;
    let hash = 0;
    for (let i = 0; i < source.length; i += 1) {
        hash = (hash * 31 + source.charCodeAt(i)) >>> 0;
    }
    const hues = [12, 184, 222, 278, 332, 48];
    const hue = hues[hash % hues.length];
    return {
        primary: `hsla(${hue}, 88%, 58%, 0.95)`,
        secondary: `hsla(${(hue + 35) % 360}, 90%, 62%, 0.88)`,
        glow: `hsla(${hue}, 90%, 62%, 0.18)`
    };
}

function PostPreviewModal({ post, onClose, originRect }) {
    const [entered, setEntered] = useState(false);
    const [motionPulse, setMotionPulse] = useState(false);
    const [panelStyle, setPanelStyle] = useState(null);

    const mediaUrl = getMediaUrl(post);
    const posterUrl = getPosterUrl(post);
    const isVideo = post?.media_type === 'video';
    const accent = getPostAccent(post);

    useEffect(() => {
        if (!post) return undefined;

        const viewportW = window.innerWidth;
        const viewportH = window.innerHeight;
        const finalWidth = Math.min(1280, Math.max(360, viewportW - 32));
        const finalHeight = Math.min(900, Math.max(360, viewportH - 32));

        let initialStyle = {
            width: `${finalWidth}px`,
            height: `${finalHeight}px`,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%) scale(1)',
            opacity: 1
        };

        if (originRect) {
            const originCenterX = originRect.left + originRect.width / 2;
            const originCenterY = originRect.top + originRect.height / 2;
            const finalCenterX = viewportW / 2;
            const finalCenterY = viewportH / 2;
            const translateX = originCenterX - finalCenterX;
            const translateY = originCenterY - finalCenterY;
            const scaleX = Math.max(0.25, originRect.width / finalWidth);
            const scaleY = Math.max(0.25, originRect.height / finalHeight);
            const scale = Math.min(scaleX, scaleY);

            initialStyle = {
                width: `${finalWidth}px`,
                height: `${finalHeight}px`,
                top: '50%',
                left: '50%',
                transform: `translate(calc(-50% + ${translateX}px), calc(-50% + ${translateY}px)) scale(${scale})`,
                opacity: 0.25
            };
        }

        setPanelStyle(initialStyle);
        const frame = window.requestAnimationFrame(() => setEntered(true));
        return () => window.cancelAnimationFrame(frame);
    }, [post, originRect]);

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [onClose]);

    if (!post) return null;

    const finalWidth = Math.min(1280, Math.max(360, window.innerWidth - 32));
    const finalHeight = Math.min(900, Math.max(360, window.innerHeight - 32));

    const style = entered
        ? {
            width: `${finalWidth}px`,
            height: `${finalHeight}px`,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%) scale(1)',
            opacity: 1
        }
        : panelStyle || {
            width: `${finalWidth}px`,
            height: `${finalHeight}px`,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%) scale(1)',
            opacity: 1
        };

    return React.createElement('div', {
        className: 'lightbox-overlay post-preview-overlay',
        onClick: (e) => e.target === e.currentTarget && onClose()
    },
        React.createElement('div', {
            className: `lightbox-panel post-preview-panel ${entered ? 'is-open' : 'is-entering'}`,
            style: {
                ...style,
                '--preview-primary': accent.primary,
                '--preview-secondary': accent.secondary,
                '--preview-glow': accent.glow
            }
        },
            React.createElement('button', {
                type: 'button',
                className: 'lightbox-close',
                onClick: onClose,
                'aria-label': 'Close post preview'
            }, '×'),
            React.createElement('div', { className: 'post-preview-shell' },
                React.createElement('div', { className: 'lightbox-media post-preview-media' },
                    isVideo
                        ? React.createElement('video', {
                              src: mediaUrl,
                              poster: posterUrl || undefined,
                              controls: true,
                              autoPlay: false,
                              preload: 'metadata'
                          })
                        : React.createElement('img', {
                              src: mediaUrl,
                              alt: post.title,
                              loading: 'eager',
                              decoding: 'async'
                          })
                ),
                React.createElement('div', { className: 'lightbox-caption post-preview-caption' },
                    React.createElement('div', { className: 'post-preview-kicker' },
                        post.is_draft ? 'Draft post' : 'Featured post'
                    ),
                    React.createElement('h3', null, post.title),
                    React.createElement('div', { className: 'post-preview-meta' },
                        React.createElement('span', { className: 'post-preview-pill' }, window.formatRelativeTime(post.created_at)),
                        post.media_type && React.createElement('span', { className: 'post-preview-pill' }, post.media_type.toUpperCase())
                    )
                )
            )
        )
    );
}

function ImageLightbox(props) {
    return React.createElement(PostPreviewModal, props);
}

function PostCard3D({ post, index, activeIndex, dragProgress, onSelect, onActivate }) {
    const [hovered, setHovered] = useState(false);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const cardRef = useRef(null);

    const relative = index - activeIndex + dragProgress;
    const abs = Math.abs(relative);
    const visible = abs <= 3.2;
    const accent = getPostAccent(post);
    const hasMedia = hasPostMedia(post);
    const mediaKind = getPostMediaKind(post);

    const translateX = relative * 34;
    const rotateY = safeClamp(-relative * 20, -28, 28);
    const scale = abs < 0.001 ? 1.05 : Math.max(0.84, 0.98 - abs * 0.05);
    const opacity = visible ? Math.max(0.14, 1 - abs * 0.24) : 0;
    const blur = 0;
    const zIndex = Math.round(100 - abs * 10);
    const yLift = hovered ? -6 : 0;

    const handlePointerMove = (e) => {
        if (!cardRef.current || abs > 0.4) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        setTilt({
            x: safeClamp((x - 0.5) * 8, -4, 4),
            y: safeClamp((0.5 - y) * 8, -4, 4)
        });
    };

    const isActive = abs < 0.2;

    return React.createElement('article', {
        ref: cardRef,
        className: `post-card post-card-3d ${isActive ? 'is-active' : ''} ${hovered ? 'is-hovered' : ''} ${!hasMedia ? 'is-text-post' : ''}`,
        style: {
            top: '50%',
            left: '50%',
            opacity,
            zIndex,
            transform: `translate3d(calc(-50% + ${translateX}vw), calc(-50% + ${yLift}px), ${-abs * 120}px) rotateY(${rotateY + (isActive ? tilt.x : 0)}deg) rotateX(${isActive ? tilt.y : 0}deg) scale(${scale})`,
            filter: blur ? `blur(${blur}px)` : 'none',
            '--card-accent': accent.primary,
            '--card-accent-secondary': accent.secondary,
            '--card-glow': accent.glow
        },
        onMouseEnter: () => setHovered(true),
        onMouseLeave: () => {
            setHovered(false);
            setTilt({ x: 0, y: 0 });
        },
        onMouseMove: handlePointerMove,
        onClick: (e) => {
            onActivate(index);
            if (hasMedia) {
                onSelect(post, e.currentTarget.getBoundingClientRect());
            }
        },
        role: 'button',
        tabIndex: 0,
        onKeyDown: (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onActivate(index);
                if (hasMedia) {
                    onSelect(post, e.currentTarget.getBoundingClientRect());
                }
            }
        }
    },
        React.createElement('div', { className: 'post-card-shell' },
            hasMedia ? React.createElement('div', {
                className: 'post-media post-media-clickable post-media-3d',
                style: { aspectRatio: post.media_width && post.media_height ? `${post.media_width} / ${post.media_height}` : '4 / 3' }
            },
                mediaKind === 'video'
                    ? React.createElement('video', {
                          src: getMediaUrl(post),
                          poster: getPosterUrl(post) || undefined,
                          preload: 'metadata',
                          controls: false,
                          muted: true,
                          playsInline: true,
                          loop: false,
                          autoPlay: false
                      })
                    : React.createElement('img', {
                          src: getMediaUrl(post),
                          alt: post.title,
                          loading: 'lazy',
                          decoding: 'async'
                      }),
                React.createElement('div', { className: 'post-overlay post-overlay-3d' },
                    React.createElement('span', { className: 'post-badge' }, post.is_draft ? 'Draft' : 'Live')
                ),
                React.createElement('div', { className: 'post-accent-strip' })
            ) : React.createElement('div', {
                className: 'post-media post-media-clickable post-media-3d post-text-only'
            },
                React.createElement('div', { className: 'post-text-only-inner' },
                    React.createElement('div', { className: 'post-text-icon' }, React.createElement(Icons.Chat)),
                    React.createElement('div', { className: 'post-text-only-copy' },
                        React.createElement('span', { className: 'post-text-only-label' }, 'Text post'),
                        React.createElement('strong', null, 'No media attached'),
                        React.createElement('span', null, 'Read the full story in the panel below')
                    )
                ),
                React.createElement('div', { className: 'post-overlay post-overlay-3d' },
                    React.createElement('span', { className: 'post-badge' }, post.is_draft ? 'Draft' : 'Live')
                ),
                React.createElement('div', { className: 'post-accent-strip' })
            ),
        )
    );
}

function ThreeDCarousel({ posts, activeIndex, setActiveIndex, onSelect, onLoadMore, hasMore, loadingMore }) {
    const viewportRef = useRef(null);
    const dragState = useRef({ startX: 0, offsetX: 0, moved: false, pointerId: null });
    const [dragOffset, setDragOffset] = useState(0);
    const [viewportWidth, setViewportWidth] = useState(0);

    useEffect(() => {
        const updateSize = () => {
            setViewportWidth(viewportRef.current?.clientWidth || window.innerWidth);
        };
        updateSize();
        window.addEventListener('resize', updateSize);
        return () => window.removeEventListener('resize', updateSize);
    }, []);

    const step = Math.max(240, viewportWidth * 0.38);
    const dragProgress = step ? dragOffset / step : 0;

    const moveActive = (delta) => {
        if (!posts.length) return;
        setActiveIndex((current) => wrapIndex(current + delta, posts.length));
    };

    const handlePointerDown = (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        dragState.current = { startX: e.clientX, offsetX: 0, moved: false, pointerId: e.pointerId };
        e.currentTarget.setPointerCapture?.(e.pointerId);
    };

    const handlePointerMove = (e) => {
        if (dragState.current.pointerId !== e.pointerId) return;
        const delta = e.clientX - dragState.current.startX;
        if (Math.abs(delta) > 4) dragState.current.moved = true;
        dragState.current.offsetX = delta;
        setDragOffset(delta);
    };

    const finishDrag = (e) => {
        if (dragState.current.pointerId !== e.pointerId) return;
        const delta = dragState.current.offsetX;
        if (Math.abs(delta) > Math.max(54, step * 0.18)) {
            moveActive(delta < 0 ? 1 : -1);
        }
        dragState.current = { startX: 0, offsetX: 0, moved: false, pointerId: null };
        setDragOffset(0);
    };

    const suppressClick = (e) => {
        if (!dragState.current.moved) return;
        e.preventDefault();
        e.stopPropagation();
        dragState.current.moved = false;
    };

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'ArrowLeft') moveActive(-1);
            if (e.key === 'ArrowRight') moveActive(1);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [posts.length, step]);

    if (!posts.length) return null;

    return React.createElement('div', { className: 'carousel-shell' },
        React.createElement('div', { className: 'carousel-topbar' },
            React.createElement('div', { className: 'carousel-copy' },
                React.createElement('p', { className: 'carousel-eyebrow' }, '3D post carousel'),
                React.createElement('h3', null, 'Swipe, drag, or use arrows to browse posts')
            ),
            React.createElement('div', { className: 'carousel-controls' },
                React.createElement('button', {
                    type: 'button',
                    className: 'carousel-nav-btn',
                    onClick: () => moveActive(-1),
                    'aria-label': 'Previous post'
                }, '←'),
                React.createElement('button', {
                    type: 'button',
                    className: 'carousel-nav-btn',
                    onClick: () => moveActive(1),
                    'aria-label': 'Next post'
                }, '→')
            )
        ),
        React.createElement('div', {
            ref: viewportRef,
            className: 'carousel-viewport',
            onPointerDown: handlePointerDown,
            onPointerMove: handlePointerMove,
            onPointerUp: finishDrag,
            onPointerCancel: finishDrag,
            onPointerLeave: finishDrag,
            onClickCapture: suppressClick
        },
            React.createElement('div', { className: 'carousel-stage' },
                posts.map((post, index) => React.createElement(PostCard3D, {
                    key: post.id,
                    post,
                    index,
                    activeIndex,
                    dragProgress,
                    onSelect,
                    onActivate: setActiveIndex
                }))
            )
        ),
        React.createElement('div', { className: 'carousel-footer' },
            React.createElement('div', { className: 'carousel-dots' },
                posts.map((post, index) => React.createElement('button', {
                    key: post.id,
                    type: 'button',
                    className: `carousel-dot ${index === activeIndex ? 'active' : ''}`,
                    onClick: () => setActiveIndex(index),
                    'aria-label': `Go to post ${index + 1}`
                }))
            ),
            hasMore && React.createElement('button', {
                type: 'button',
                className: 'btn btn-secondary carousel-load-more',
                onClick: onLoadMore,
                disabled: loadingMore
            }, loadingMore ? 'Loading more…' : 'Load More')
        )
    );
}

// Journey Page (Simple Image Gallery)
function JourneyDetailsPanel({ post }) {
    if (!post) return null;

    return React.createElement('section', { className: 'journey-details-panel' },
        React.createElement('div', { className: 'journey-details-head' },
            React.createElement('div', null,
                React.createElement('p', { className: 'journey-details-eyebrow' }, 'Selected post'),
                React.createElement('h3', null, post.title)
            ),
            React.createElement('div', { className: 'post-preview-meta journey-details-meta' },
                React.createElement('span', { className: 'post-preview-pill' }, window.formatRelativeTime(post.created_at)),
                post.media_type && React.createElement('span', { className: 'post-preview-pill' }, post.media_type.toUpperCase()),
                !hasPostMedia(post) && React.createElement('span', { className: 'post-preview-pill' }, 'TEXT ONLY')
            )
        ),
        React.createElement('div', { className: 'journey-details-body' },
            React.createElement('p', null, post.description || 'No description provided for this post yet.')
        )
    );
}



function JourneyOrbitCarousel({ posts, activeIndex, motionDirection, onPrev, onNext, onSelect, onOpenActive }) {
    const post = posts[activeIndex];
    const [entered, setEntered] = useState(false);
    const [orbitAngle, setOrbitAngle] = useState(() => -(activeIndex * (posts.length > 0 ? 360 / posts.length : 0)));
    const orbitAngleRef = useRef(orbitAngle);
    const firstRenderRef = useRef(true);
    const initialAlignedRef = useRef(false);
    const animationRef = useRef(null);
    const total = posts.length;
    const stepDegrees = total > 0 ? 360 / total : 0;
    const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const ringRadius = viewportWidth < 768 ? 140 : viewportWidth < 1100 ? 210 : 290;

    useEffect(() => {
        if (!post) return undefined;

        setEntered(false);
        const frame = window.requestAnimationFrame(() => setEntered(true));
        return () => window.cancelAnimationFrame(frame);
    }, [post?.id]);

    useEffect(() => {
        if (!post || initialAlignedRef.current) return undefined;

        const alignedAngle = -(activeIndex * stepDegrees);
        orbitAngleRef.current = alignedAngle;
        setOrbitAngle(alignedAngle);
        initialAlignedRef.current = true;
        return undefined;
    }, [post?.id, activeIndex, stepDegrees]);

    useEffect(() => {
        orbitAngleRef.current = orbitAngle;
    }, [orbitAngle]);

    useEffect(() => {
        if (!post || !total || total < 2 || !stepDegrees) return undefined;

        if (firstRenderRef.current) {
            firstRenderRef.current = false;
            return undefined;
        }

        if (animationRef.current) {
            window.cancelAnimationFrame(animationRef.current);
        }

        const direction = motionDirection === 'prev' ? 1 : -1;
        const start = orbitAngleRef.current;
        const target = start + (stepDegrees * direction);
        const duration = 720;
        const startTime = performance.now();

        const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

        const tick = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(1, elapsed / duration);
            const eased = easeOutCubic(progress);
            const nextAngle = start + ((target - start) * eased);
            setOrbitAngle(nextAngle);

            if (progress < 1) {
                animationRef.current = window.requestAnimationFrame(tick);
            } else {
                orbitAngleRef.current = target;
                animationRef.current = null;
            }
        };

        animationRef.current = window.requestAnimationFrame(tick);

        return () => {
            if (animationRef.current) {
                window.cancelAnimationFrame(animationRef.current);
                animationRef.current = null;
            }
        };
    }, [post?.id, motionDirection, stepDegrees, total]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowLeft' && posts.length > 1) {
                e.preventDefault();
                onPrev();
            }
            if (e.key === 'ArrowRight' && posts.length > 1) {
                e.preventDefault();
                onNext();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onPrev, onNext, posts.length]);

    if (!post) return null;

    const getOrbitStyle = (index) => {
        const angle = ((index * stepDegrees) + orbitAngle) % 360;
        const normalized = angle < 0 ? angle + 360 : angle;
        const rad = (normalized * Math.PI) / 180;
        const depth = Math.cos(rad);
        const frontness = Math.max(0.08, depth);
        const scale = 0.44 + (frontness * 0.56);
        const opacity = 0.08 + (frontness * 0.92);
        const zIndex = Math.round((frontness * 1000) + 100);

        return {
            transform: `translate(-50%, -50%) rotateY(${normalized}deg) translateZ(${ringRadius}px) scale(${scale})`,
            opacity,
            zIndex
        };
    };

    const handleItemClick = (index) => {
        if (index === activeIndex) {
            onOpenActive?.();
            return;
        }
        onSelect(index);
    };

    return React.createElement('section', {
        className: `journey-orbit-showcase ${entered ? 'is-open' : 'is-entering'}`,
        'aria-label': 'Journey image loop'
    },
        React.createElement('div', { className: 'journey-orbit-frame' },
            total > 1 && React.createElement('button', {
                type: 'button',
                className: 'journey-orbit-nav journey-orbit-prev',
                onClick: onPrev,
                'aria-label': 'Previous image'
            }, '‹'),
            total > 1 && React.createElement('button', {
                type: 'button',
                className: 'journey-orbit-nav journey-orbit-next',
                onClick: onNext,
                'aria-label': 'Next image'
            }, '›'),
            React.createElement('div', { className: 'journey-orbit-stage journey-orbit-stage-inline' },
                React.createElement('div', { className: 'journey-orbit-ring' },
                    posts.map((item, index) => {
                        const itemMedia = getMediaUrl(item);
                        const itemPoster = getPosterUrl(item);
                        if (!itemMedia && !itemPoster) return null;

                        const isActive = index === activeIndex;

                        return React.createElement('button', {
                            key: item.id,
                            type: 'button',
                            className: `journey-orbit-item ${isActive ? 'is-active' : ''}`,
                            style: getOrbitStyle(index),
                            onClick: () => handleItemClick(index),
                            'aria-label': `${item.title}${isActive ? ' (open full view)' : ''}`
                        },
                            React.createElement('img', {
                                src: itemMedia || itemPoster,
                                alt: item.title,
                                loading: isActive ? 'eager' : 'lazy',
                                decoding: 'async',
                                style: { transform: `rotateY(${-(((index * stepDegrees) + orbitAngle) % 360)}deg)` }
                            })
                        );
                    })
                )
            )
        )
    );
}

function JourneyLightbox({ post, onClose }) {
    const [entered, setEntered] = useState(false);
    const mediaUrl = getMediaUrl(post);
    const posterUrl = getPosterUrl(post);
    const isVideo = post?.media_type === 'video';

    useEffect(() => {
        if (!post) return undefined;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        setEntered(false);
        const frame = window.requestAnimationFrame(() => setEntered(true));

        return () => {
            window.cancelAnimationFrame(frame);
            document.body.style.overflow = previousOverflow;
        };
    }, [post?.id]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    if (!post) return null;

    return React.createElement('div', {
        className: 'lightbox-overlay journey-image-overlay',
        onClick: (e) => e.target === e.currentTarget && onClose(),
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': post.title
    },
        React.createElement('div', {
            className: `journey-image-panel ${entered ? 'is-open' : 'is-entering'}`
        },
            React.createElement('button', {
                type: 'button',
                className: 'journey-image-close',
                onClick: onClose,
                'aria-label': 'Close image viewer'
            }, '×'),
            React.createElement('div', { className: 'journey-image-media' },
                isVideo
                    ? React.createElement('video', {
                        src: mediaUrl,
                        poster: posterUrl || undefined,
                        controls: true,
                        autoPlay: false,
                        preload: 'metadata'
                    })
                    : React.createElement('img', {
                        src: mediaUrl,
                        alt: post.title,
                        loading: 'eager',
                        decoding: 'async'
                    })
            )
        )
    );
}



function JourneyPage() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [selectedPost, setSelectedPost] = useState(null);
    const [orbitIndex, setOrbitIndex] = useState(0);
    const [orbitDirection, setOrbitDirection] = useState('next');
    const [lightboxIndex, setLightboxIndex] = useState(null);
    const loadingRequest = useRef(0);

    useEffect(() => {
        let mounted = true;
        const requestId = ++loadingRequest.current;
        const loadPosts = async () => {
            setLoading(true);
            try {
                const data = await window.getPosts(page, 12);
                if (!mounted || requestId !== loadingRequest.current) return;
                setPosts((prev) => (page === 1 ? data.items : [...prev, ...data.items]));
                setHasMore(data.page < data.pages);
            } catch (err) {
                console.error('Failed to load posts:', err);
            } finally {
                if (mounted && requestId === loadingRequest.current) {
                    setLoading(false);
                }
            }
        };
        loadPosts();
        return () => {
            mounted = false;
        };
    }, [page]);

    const galleryPosts = posts.filter((post) => hasPostMedia(post) && post.media_type !== 'video');

    useEffect(() => {
        if (!selectedPost && posts.length > 0) {
            const firstMediaPost = galleryPosts[0] || posts.find((post) => hasPostMedia(post) && post.media_type !== 'video') || posts.find((post) => hasPostMedia(post)) || posts[0];
            setSelectedPost(firstMediaPost || null);
            if (firstMediaPost) {
                const firstIndex = galleryPosts.findIndex((post) => post.id === firstMediaPost.id);
                setOrbitIndex(firstIndex >= 0 ? firstIndex : 0);
            }
        }
        if (selectedPost && !posts.some((post) => post.id === selectedPost.id)) {
            const fallback = galleryPosts[0] || posts[0] || null;
            setSelectedPost(fallback);
            if (fallback) {
                const fallbackIndex = galleryPosts.findIndex((post) => post.id === fallback.id);
                setOrbitIndex(fallbackIndex >= 0 ? fallbackIndex : 0);
            }
        }
    }, [posts, selectedPost, galleryPosts]);

    useEffect(() => {
        if (lightboxIndex == null) return undefined;
        if (!galleryPosts[lightboxIndex]) {
            setLightboxIndex(null);
        }
        return undefined;
    }, [lightboxIndex, galleryPosts]);

    const loadMore = () => {
        setPage((p) => p + 1);
    };

    const openLightbox = (index) => {
        setLightboxIndex(index);
    };

    const closeLightbox = () => setLightboxIndex(null);

    const moveOrbit = (delta) => {
        if (!galleryPosts.length) return;
        setOrbitDirection(delta > 0 ? 'next' : 'prev');
        setOrbitIndex((current) => {
            const nextIndex = wrapIndex((current == null ? 0 : current) + delta, galleryPosts.length);
            const nextPost = galleryPosts[nextIndex] || null;
            setSelectedPost(nextPost);
            return nextIndex;
        });
    };

    const selectOrbitIndex = (index) => {
        if (!galleryPosts[index]) return;
        setOrbitDirection(index >= orbitIndex ? 'next' : 'prev');
        setOrbitIndex(index);
        setSelectedPost(galleryPosts[index] || null);
    };

    if (loading && posts.length === 0) return React.createElement(Loading);

    if (posts.length === 0) {
        return React.createElement('section', { className: 'section' },
            React.createElement('div', { className: 'container' },
                React.createElement('div', { className: 'section-header' },
                    React.createElement('h2', { className: 'section-title' }, 'Portfolio Gallery')
                ),
                React.createElement(EmptyState, {
                    title: 'No posts yet',
                    text: 'Check back soon for new work!'
                })
            )
        );
    }

    return React.createElement('section', { className: 'section journey-section journey-section-clean' },
        React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'section-header journey-header' },
                React.createElement('h2', { className: 'section-title' }, 'Portfolio Gallery'),
                React.createElement('p', { className: 'section-subtitle' },
                    'Selected work and highlights from the portfolio.'
                )
            ),
            React.createElement(JourneyOrbitCarousel, {
                posts: galleryPosts,
                activeIndex: orbitIndex,
                motionDirection: orbitDirection,
                onPrev: () => moveOrbit(-1),
                onNext: () => moveOrbit(1),
                onSelect: selectOrbitIndex,
                onOpenActive: () => setLightboxIndex(orbitIndex)
            }),
            hasMore && React.createElement('div', { className: 'journey-load-more-wrap' },
                React.createElement('button', {
                    type: 'button',
                    className: 'btn btn-secondary journey-load-more',
                    onClick: loadMore,
                    disabled: loading
                }, loading ? 'Loading…' : 'Load more')
            ),
            React.createElement(JourneyDetailsPanel, { post: selectedPost || posts[0] }),
            lightboxIndex != null && React.createElement(JourneyLightbox, {
                post: galleryPosts[lightboxIndex] || null,
                onClose: closeLightbox
            })
        )
    );
}


// Contact Page
function ContactPage() {
    const [contactInfo, setContactInfo] = useState(null);
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(false);
    
    useEffect(() => {
        window.getContactInfo()
            .then(data => setContactInfo(normalizeContactInfo(data)))
            .catch(() => {});
    }, []);
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus(null);
        
        try {
            await window.submitContact(formData);
            setStatus({ type: 'success', message: 'Message sent successfully!' });
            setFormData({ name: '', email: '', message: '' });
        } catch (err) {
            setStatus({ type: 'error', message: err.message });
        } finally {
            setLoading(false);
        }
    };
    
    const socialLinks = normalizeSocialLinks(contactInfo?.social_json);
    
    return React.createElement('section', { className: 'section' },
        React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'section-header' },
                React.createElement('h2', { className: 'section-title' }, 'Get In Touch With Mya')
            ),
            
            React.createElement('div', { className: 'contact-grid' },
                React.createElement('div', { className: 'contact-info' },
                    React.createElement('h3', null, 'Contact Details'),
                    
                    contactInfo?.email && React.createElement('div', { className: 'contact-item' },
                        React.createElement(Icons.Mail),
                        React.createElement('span', null, contactInfo.email)
                    ),
                    
                    contactInfo?.phone && React.createElement('div', { className: 'contact-item' },
                        React.createElement(Icons.Phone),
                        React.createElement('span', null, contactInfo.phone)
                    ),
                    
                    React.createElement('div', { className: 'social-links' },
                        SOCIAL_LINK_DEFS
                            .filter(def => socialLinks[def.key])
                            .map(def => React.createElement('a', { 
                                key: def.key,
                                href: socialLinks[def.key],
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                title: def.label
                            }, React.createElement(def.icon)))
                    )
                ),
                
                React.createElement('form', { onSubmit: handleSubmit },
                    status && React.createElement('div', { 
                        className: `alert alert-${status.type}` 
                    }, status.message),
                    
                    React.createElement('div', { className: 'form-group' },
                        React.createElement('label', { className: 'form-label' }, 'Name'),
                        React.createElement('input', {
                            type: 'text',
                            className: 'form-input',
                            value: formData.name,
                            onChange: (e) => setFormData({ ...formData, name: e.target.value }),
                            required: true
                        })
                    ),
                    
                    React.createElement('div', { className: 'form-group' },
                        React.createElement('label', { className: 'form-label' }, 'Email'),
                        React.createElement('input', {
                            type: 'email',
                            className: 'form-input',
                            value: formData.email,
                            onChange: (e) => setFormData({ ...formData, email: e.target.value }),
                            required: true
                        })
                    ),
                    
                    React.createElement('div', { className: 'form-group' },
                        React.createElement('label', { className: 'form-label' }, 'Message'),
                        React.createElement('textarea', {
                            className: 'form-textarea',
                            value: formData.message,
                            onChange: (e) => setFormData({ ...formData, message: e.target.value }),
                            required: true
                        })
                    ),
                    
                    React.createElement('button', { 
                        type: 'submit', 
                        className: 'btn btn-primary',
                        disabled: loading
                    }, loading ? 'Sending...' : 'Send Message')
                )
            )
        )
    );
}

// Owner Login Screen
function OwnerLoginScreen() {
    const { login } = useAuth();
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            await login(password);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return React.createElement('section', { className: 'section owner-page' },
        React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'owner-header', style: { marginBottom: 24 } },
                React.createElement('h1', null, 'Portfolio Dashboard')
            ),
            React.createElement('div', { className: 'owner-login-card' },
                React.createElement('p', { className: 'modal-subtitle', style: { marginBottom: 20 } }, 'Enter password to access the portfolio dashboard'),
                error && React.createElement('div', { className: 'alert alert-error' }, error),
                React.createElement('form', { onSubmit: handleSubmit },
                    React.createElement('div', { className: 'form-group' },
                        React.createElement('label', { className: 'form-label' }, 'Password'),
                        React.createElement('input', {
                            type: 'password',
                            className: 'form-input',
                            value: password,
                            onChange: (e) => setPassword(e.target.value),
                            placeholder: 'Enter password',
                            required: true
                        })
                    ),
                    React.createElement('button', {
                        type: 'submit',
                        className: 'btn btn-primary',
                        disabled: loading
                    }, loading ? 'Logging in...' : 'Access Dashboard')
                )
            )
        )
    );
}

// Owner Page
function OwnerPage() {
    const { isAuth, login, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('posts');
    const [posts, setPosts] = useState([]);
    const [contactInfo, setContactInfo] = useState({
        email: '',
        phone: '',
        social_json: getDefaultSocialLinks(),
        bio: PROFILE_BIO
    });
    const [inboxMessages, setInboxMessages] = useState([]);
    const [inboxLoading, setInboxLoading] = useState(true);
    const [inboxUnreadCount, setInboxUnreadCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState(null);
    const [ownerPassword, setOwnerPassword] = useState('');
    const [ownerLoginLoading, setOwnerLoginLoading] = useState(false);
    const [ownerLoginError, setOwnerLoginError] = useState(null);

    const [postForm, setPostForm] = useState({
        title: '',
        description: '',
        isDraft: false,
        mediaFile: null,
        mediaWidth: '',
        mediaHeight: ''
    });
    const [previewUrl, setPreviewUrl] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const refreshInbox = async ({ markSeen = false } = {}) => {
        setInboxLoading(true);
        try {
            const inboxData = await window.getContactMessages(1, 500);
            const messages = normalizeInboxMessages(inboxData);
            const seenAt = readInboxLastSeenAt();
            setInboxMessages(messages);
            setInboxUnreadCount(getUnreadInboxCount(messages, seenAt));

            if (markSeen) {
                const latestTimestamp = getLatestInboxTimestamp(messages);
                const nextSeenAt = Math.max(seenAt, latestTimestamp || Date.now());
                writeInboxLastSeenAt(nextSeenAt);
                setInboxUnreadCount(0);
            }
        } catch (err) {
            console.error('Failed to load inbox:', err);
            setMessage({ type: 'error', text: err.message });
        } finally {
            setInboxLoading(false);
        }
    };

    const loadData = async () => {
        try {
            const [postsData, infoData] = await Promise.all([
                window.getPosts(1, 50),
                window.getContactInfo()
            ]);

            setPosts(postsData.items || []);
            setContactInfo(normalizeContactInfo(infoData));

            if (isAuth) {
                await refreshInbox(false);
            } else {
                setInboxMessages([]);
                setInboxUnreadCount(0);
                setInboxLoading(false);
            }
        } catch (err) {
            console.error('Failed to load data:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, [isAuth]);

    const handleOwnerLogin = async (e) => {
        e.preventDefault();
        setOwnerLoginLoading(true);
        setOwnerLoginError(null);
        try {
            await login(ownerPassword);
            setOwnerPassword('');
        } catch (err) {
            setOwnerLoginError(err.message);
        } finally {
            setOwnerLoginLoading(false);
        }
    };

    const handleOpenInbox = async () => {
        if (!isAuth) return;
        setActiveTab('inbox');
        await refreshInbox(true);
    };

    const handleFileSelect = (file) => {
        const validation = window.validateFile(file);
        if (!validation.valid) {
            setMessage({ type: 'error', text: validation.error });
            return;
        }
        setPostForm({ ...postForm, mediaFile: file });
        setPreviewUrl(URL.createObjectURL(file));
        setMessage(null);
    };

    const handleDropzoneClick = () => {
        if (!isAuth) return;
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*,video/*';
        input.onchange = (e) => {
            if (e.target.files[0]) {
                handleFileSelect(e.target.files[0]);
            }
        };
        input.click();
    };

    const handleCreatePost = async (e) => {
        e.preventDefault();
        if (!isAuth) return;
        setSubmitting(true);
        setMessage(null);
        try {
            await window.createPost(postForm, postForm.mediaFile);
            setMessage({ type: 'success', text: 'Post created successfully!' });
            setPostForm({ title: '', description: '', isDraft: false, mediaFile: null, mediaWidth: '', mediaHeight: '' });
            setPreviewUrl(null);
            loadData();
        } catch (err) {
            setMessage({ type: 'error', text: err.message });
        } finally {
            setSubmitting(false);
        }
    };

    const handleDeletePost = async (id) => {
        if (!isAuth) return;
        if (!confirm('Are you sure you want to delete this post?')) return;
        try {
            await window.deletePost(id);
            setPosts(posts.filter(p => p.id !== id));
            setMessage({ type: 'success', text: 'Post deleted!' });
        } catch (err) {
            setMessage({ type: 'error', text: err.message });
        }
    };

    const handleDeleteMessage = async (id) => {
        if (!isAuth) return;
        if (!confirm('Delete this message?')) return;
        try {
            await window.deleteContactMessage(id);
            setInboxMessages(prev => {
                const next = prev.filter(item => item.id !== id);
                setInboxUnreadCount(getUnreadInboxCount(next));
                return next;
            });
            setMessage({ type: 'success', text: 'Message deleted!' });
        } catch (err) {
            setMessage({ type: 'error', text: err.message });
        }
    };

    const handleUpdateContact = async (e) => {
        e.preventDefault();
        if (!isAuth) return;
        try {
            await window.updateContactInfo(contactInfo);
            setMessage({ type: 'success', text: 'Contact info updated!' });
        } catch (err) {
            setMessage({ type: 'error', text: err.message });
        }
    };

    if (loading) return React.createElement(Loading);

    return React.createElement('div', { className: 'owner-page' },
        React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'owner-header' },
                React.createElement('h1', null, 'Portfolio Dashboard'),
                isAuth && React.createElement('button', {
                    className: 'logout-btn',
                    onClick: logout
                }, React.createElement(Icons.LogOut), ' Logout')
            ),

            !isAuth && React.createElement('div', { className: 'owner-login-card', style: { marginBottom: 24 } },
                React.createElement('p', { className: 'modal-subtitle', style: { marginBottom: 16 } }, 'Enter password to manage portfolio posts, contact details, and messages.'),
                ownerLoginError && React.createElement('div', { className: 'alert alert-error' }, ownerLoginError),
                React.createElement('form', { onSubmit: handleOwnerLogin },
                    React.createElement('div', { className: 'form-group' },
                        React.createElement('label', { className: 'form-label' }, 'Password'),
                        React.createElement('input', {
                            type: 'password',
                            className: 'form-input',
                            value: ownerPassword,
                            onChange: (e) => setOwnerPassword(e.target.value),
                            placeholder: 'Enter password',
                            required: true
                        })
                    ),
                    React.createElement('button', {
                        type: 'submit',
                        className: 'btn btn-primary',
                        disabled: ownerLoginLoading
                    }, ownerLoginLoading ? 'Logging in...' : 'Access Dashboard')
                )
            ),

            message && React.createElement('div', {
                className: `alert alert-${message.type}`
            }, message.text),

            React.createElement('div', { className: 'owner-tabs' },
                React.createElement('button', {
                    className: `tab-btn ${activeTab === 'posts' ? 'active' : ''}`,
                    onClick: () => setActiveTab('posts')
                }, 'Posts'),
                isAuth && React.createElement('button', {
                    className: `tab-btn ${activeTab === 'contact' ? 'active' : ''}`,
                    onClick: () => setActiveTab('contact')
                }, 'Contact Info'),
                isAuth && React.createElement('button', {
                    className: `tab-btn tab-btn-inbox ${activeTab === 'inbox' ? 'active' : ''}`,
                    onClick: handleOpenInbox
                }, React.createElement('span', { className: 'tab-btn-label' }, 'Inbox'),
                inboxUnreadCount > 0 && React.createElement('span', { className: 'tab-badge' }, inboxUnreadCount))
            ),

            activeTab === 'posts' && React.createElement('div', null,
                isAuth && React.createElement(React.Fragment, null,
                    React.createElement('h3', { style: { marginBottom: 24 } }, 'Create New Portfolio Post'),
                    React.createElement('form', { onSubmit: handleCreatePost, style: { marginBottom: 48 } },
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', { className: 'form-label' }, 'Title'),
                            React.createElement('input', {
                                type: 'text',
                                className: 'form-input',
                                value: postForm.title,
                                onChange: (e) => setPostForm({ ...postForm, title: e.target.value }),
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'form-group' },
                            React.createElement('label', { className: 'form-label' }, 'Description'),
                            React.createElement('textarea', {
                                className: 'form-textarea',
                                value: postForm.description,
                                onChange: (e) => setPostForm({ ...postForm, description: e.target.value })
                            })
                        ),
                        React.createElement('div', { className: 'form-grid-2' },
                            React.createElement('div', { className: 'form-group' },
                                React.createElement('label', { className: 'form-label' }, 'Image Width'),
                                React.createElement('input', {
                                    type: 'number',
                                    min: '1',
                                    step: '1',
                                    className: 'form-input',
                                    value: postForm.mediaWidth,
                                    onChange: (e) => setPostForm({ ...postForm, mediaWidth: e.target.value }),
                                    placeholder: 'e.g. 1200'
                                })
                            ),
                            React.createElement('div', { className: 'form-group' },
                                React.createElement('label', { className: 'form-label' }, 'Image Height'),
                                React.createElement('input', {
                                    type: 'number',
                                    min: '1',
                                    step: '1',
                                    className: 'form-input',
                                    value: postForm.mediaHeight,
                                    onChange: (e) => setPostForm({ ...postForm, mediaHeight: e.target.value }),
                                    placeholder: 'e.g. 900'
                                })
                            )
                        ),
                        React.createElement('div', {
                            className: 'dropzone',
                            onClick: handleDropzoneClick
                        },
                            previewUrl
                                ? React.createElement('div', { className: 'preview-container' },
                                    postForm.mediaFile?.type?.startsWith('video')
                                        ? React.createElement('video', { src: previewUrl, controls: true })
                                        : React.createElement('img', { src: previewUrl, alt: 'Preview' }),
                                    React.createElement('button', {
                                        type: 'button',
                                        className: 'preview-remove',
                                        onClick: (e) => {
                                            e.stopPropagation();
                                            setPostForm({ ...postForm, mediaFile: null });
                                            setPreviewUrl(null);
                                        }
                                    }, '×')
                                )
                                : React.createElement(React.Fragment, null,
                                    React.createElement('div', { className: 'dropzone-icon' }, React.createElement(Icons.Upload)),
                                    React.createElement('p', { className: 'dropzone-text' }, 'Click or drag to upload media'),
                                    React.createElement('p', { className: 'dropzone-hint' }, 'Images up to 10MB, Videos up to 300MB')
                                )
                        ),
                        React.createElement('div', { className: 'form-group', style: { marginTop: 24 } },
                            React.createElement('label', { className: 'toggle-container' },
                                React.createElement('div', {
                                    className: `toggle ${postForm.isDraft ? 'active' : ''}`,
                                    onClick: () => setPostForm({ ...postForm, isDraft: !postForm.isDraft })
                                }, React.createElement('div', { className: 'toggle-thumb' })),
                                React.createElement('span', { className: 'toggle-label' }, 'Save as draft')
                            )
                        ),
                        React.createElement('button', {
                            type: 'submit',
                            className: 'btn btn-primary',
                            disabled: submitting
                        }, submitting ? 'Creating...' : 'Create Post')
                    )
                ),

                React.createElement('h3', { style: { marginBottom: 24 } }, 'Recent Portfolio Posts'),
                posts.length === 0
                    ? React.createElement('p', { style: { color: 'var(--muted)' } }, 'No posts yet.')
                    : React.createElement('div', { className: 'posts-list' },
                        posts.map(post =>
                            React.createElement('div', { key: post.id, className: 'post-list-item' },
                                post.thumbnail_path
                                    ? React.createElement('img', {
                                        className: 'post-list-thumb',
                                        src: `${window.API_URL}/media/${post.thumbnail_path}`,
                                        alt: ''
                                    })
                                    : React.createElement('div', {
                                        className: 'post-list-thumb',
                                        style: { background: 'var(--border)' }
                                    }),
                                React.createElement('div', { className: 'post-list-info' },
                                    React.createElement('p', { className: 'post-list-title' }, post.title),
                                    React.createElement('p', { className: 'post-list-meta' },
                                        window.formatRelativeTime(post.created_at),
                                        post.is_draft && ' • Draft'
                                    )
                                ),
                                isAuth && React.createElement('div', { className: 'post-list-actions' },
                                    React.createElement('button', {
                                        className: 'btn btn-danger',
                                        onClick: () => handleDeletePost(post.id)
                                    }, React.createElement(Icons.Trash))
                                )
                            )
                        )
                    )
            ),

            isAuth && activeTab === 'contact' && React.createElement('form', { onSubmit: handleUpdateContact },
                React.createElement('div', { className: 'form-group' },
                    React.createElement('label', { className: 'form-label' }, 'Email'),
                    React.createElement('input', {
                        type: 'email',
                        className: 'form-input',
                        value: contactInfo.email || '',
                        onChange: (e) => setContactInfo({ ...contactInfo, email: e.target.value })
                    })
                ),
                React.createElement('div', { className: 'form-group' },
                    React.createElement('label', { className: 'form-label' }, 'Phone'),
                    React.createElement('input', {
                        type: 'tel',
                        className: 'form-input',
                        value: contactInfo.phone || '',
                        onChange: (e) => setContactInfo({ ...contactInfo, phone: e.target.value })
                    })
                ),
                React.createElement('div', { className: 'form-group' },
                    React.createElement('label', { className: 'form-label' }, 'Bio'),
                    React.createElement('textarea', {
                        className: 'form-textarea',
                        value: contactInfo.bio || '',
                        onChange: (e) => setContactInfo({ ...contactInfo, bio: e.target.value })
                    })
                ),
                React.createElement('div', { className: 'social-input-grid' },
                    SOCIAL_LINK_DEFS.map(def =>
                        React.createElement('div', { className: 'form-group', key: def.key },
                            React.createElement('label', { className: 'form-label' }, def.label),
                            React.createElement('input', {
                                type: 'url',
                                className: 'form-input',
                                value: contactInfo.social_json?.[def.key] || '',
                                onChange: (e) => setContactInfo({
                                    ...contactInfo,
                                    social_json: {
                                        ...normalizeSocialLinks(contactInfo.social_json),
                                        [def.key]: e.target.value
                                    }
                                }),
                                placeholder: `https://${def.key}.com/...`
                            })
                        )
                    )
                ),
                React.createElement('button', {
                    type: 'submit',
                    className: 'btn btn-primary'
                }, 'Save Portfolio Info')
            ),

            isAuth && activeTab === 'inbox' && React.createElement('div', { className: 'inbox-panel' },
                inboxLoading
                    ? React.createElement(Loading)
                    : inboxMessages.length === 0
                        ? React.createElement('p', { style: { color: 'var(--muted)' } }, 'No messages in inbox yet.')
                        : React.createElement('div', { className: 'inbox-list' },
                            inboxMessages.map(messageItem =>
                                React.createElement('article', { key: messageItem.id, className: 'inbox-card' },
                                    React.createElement('div', { className: 'inbox-card-header' },
                                        React.createElement('div', { className: 'inbox-card-title-wrap' },
                                            React.createElement('h4', { className: 'inbox-card-title' }, messageItem.name || 'Unknown sender'),
                                            React.createElement('span', { className: 'inbox-card-email' }, messageItem.email || 'No email provided')
                                        ),
                                        React.createElement('div', { className: 'inbox-card-meta' },
                                            React.createElement('span', { className: 'inbox-card-time' }, window.formatRelativeTime(messageItem.created_at)),
                                            parseTimestamp(messageItem.created_at) > readInboxLastSeenAt() && React.createElement('span', { className: 'inbox-unread-dot', title: 'New message' })
                                        )
                                    ),
                                    React.createElement('p', { className: 'inbox-message' }, messageItem.message),
                                    React.createElement('div', { className: 'inbox-card-actions' },
                                        React.createElement('button', {
                                            type: 'button',
                                            className: 'btn btn-danger',
                                            onClick: () => handleDeleteMessage(messageItem.id)
                                        }, React.createElement(Icons.Trash), ' Delete')
                                    )
                                )
                            )
                        )
            )
        )
    );
}
// ==================== MAIN APP ====================

function App() {
    const [currentPage, setCurrentPage] = useState('home');
    const { isAuth } = useAuth();

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return React.createElement(HomePage, { onNavigate: setCurrentPage });
            case 'about':
                return React.createElement(AboutPage, { onNavigate: setCurrentPage });
            case 'journey':
                return React.createElement(JourneyPage);
            case 'contact':
                return React.createElement(ContactPage);
            case 'owner':
                return React.createElement(OwnerPage);
            default:
                return React.createElement(HomePage, { onNavigate: setCurrentPage });
        }
    };
    
    return React.createElement('div', { className: 'app' },
        React.createElement(Navbar, { 
            currentPage: currentPage, 
            onNavigate: setCurrentPage 
        }),
        
        React.createElement('main', { className: 'page-shell' },
            React.createElement('div', { key: currentPage, className: 'page-transition' }, renderPage())
        ),
        
        React.createElement(Footer),
        React.createElement(MobileNav, { 
            currentPage: currentPage, 
            onNavigate: setCurrentPage 
        })
    );
}

// Mount the app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(AuthProvider, null, React.createElement(App)));
