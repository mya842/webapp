/**
 * Portfolio WebApp - Utility Functions
 * Backend API URL: Set this to your Railway backend domain
 * Example: const API_URL = 'https://your-app.up.railway.app';
 */

// ==================== CONFIGURATION ====================
// Railway: Update this with your backend domain after deployment
const API_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:8000' 
    : '${API_URL}';

// ==================== STORAGE ====================
// JWT stored in memory (not localStorage for security)
let authToken = null;

function setAuthToken(token) {
    authToken = token;
}

function getAuthToken() {
    return authToken;
}

function clearAuthToken() {
    authToken = null;
}

function isAuthenticated() {
    return !!authToken;
}

// ==================== API CLIENT ====================

/**
 * Make authenticated API request
 * @param {string} endpoint - API endpoint (e.g., '/posts')
 * @param {object} options - Fetch options
 * @returns {Promise} - Response data
 */
async function apiRequest(endpoint, options = {}) {
    const url = `${API_URL}${endpoint}`;
    
    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        },
        ...options
    };
    
    // Add auth token if available
    if (authToken) {
        config.headers['Authorization'] = `Bearer ${authToken}`;
    }
    
    // Handle FormData (don't set Content-Type, browser will set with boundary)
    if (options.body instanceof FormData) {
        delete config.headers['Content-Type'];
    }
    
    try {
        const response = await fetch(url, config);
        
        // Handle 401 - token expired
        if (response.status === 401) {
            clearAuthToken();
            window.dispatchEvent(new CustomEvent('auth:expired'));
            throw new Error('Session expired. Please log in again.');
        }
        
        // Handle 429 - rate limited
        if (response.status === 429) {
            const data = await response.json();
            throw new Error(data.detail || 'Too many requests. Please try again later.');
        }
        
        // Parse JSON response
        const data = await response.json().catch(() => null);
        
        if (!response.ok) {
            throw new Error(data?.detail || `Request failed: ${response.status}`);
        }
        
        return data;
    } catch (error) {
        if (error.message.includes('Failed to fetch')) {
            throw new Error('Cannot connect to server. Please check your connection.');
        }
        throw error;
    }
}

// ==================== AUTH API ====================

/**
 * Authenticate owner with password
 * @param {string} password - Owner password
 * @returns {Promise} - { token }
 */
async function login(password) {
    const data = await apiRequest('/auth/check', {
        method: 'POST',
        body: JSON.stringify({ password })
    });
    
    if (data.token) {
        setAuthToken(data.token);
    }
    
    return data;
}

function logout() {
    clearAuthToken();
}

// ==================== POSTS API ====================

/**
 * Get paginated posts
 * @param {number} page - Page number
 * @param {number} pageSize - Items per page
 * @returns {Promise} - Paginated posts
 */
async function getPosts(page = 1, pageSize = 12) {
    return apiRequest(`/posts?page=${page}&page_size=${pageSize}`);
}

/**
 * Get single post
 * @param {number} id - Post ID
 * @returns {Promise} - Post data
 */
async function getPost(id) {
    return apiRequest(`/posts/${id}`);
}

/**
 * Create new post with optional media
 * @param {object} postData - { title, description, isDraft }
 * @param {File} mediaFile - Optional media file
 * @returns {Promise} - Created post
 */
async function createPost(postData, mediaFile = null) {
    const formData = new FormData();
    formData.append('title', postData.title);
    if (postData.description) formData.append('description', postData.description);
    formData.append('is_draft', postData.isDraft);
    if (postData.mediaWidth) formData.append('media_width', postData.mediaWidth);
    if (postData.mediaHeight) formData.append('media_height', postData.mediaHeight);
    if (mediaFile) formData.append('media', mediaFile);
    
    return apiRequest('/posts', {
        method: 'POST',
        body: formData
    });
}

/**
 * Update existing post
 * @param {number} id - Post ID
 * @param {object} updates - Fields to update
 * @returns {Promise} - Updated post
 */
async function updatePost(id, updates) {
    return apiRequest(`/posts/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
    });
}

/**
 * Delete post
 * @param {number} id - Post ID
 * @returns {Promise}
 */
async function deletePost(id) {
    return apiRequest(`/posts/${id}`, {
        method: 'DELETE'
    });
}

// ==================== CONTACT API ====================

/**
 * Submit contact form
 * @param {object} message - { name, email, message }
 * @returns {Promise}
 */
async function submitContact(message) {
    return apiRequest('/contact', {
        method: 'POST',
        body: JSON.stringify(message)
    });
}

/**
 * Get contact info (public)
 * @returns {Promise} - Contact info
 */
async function getContactInfo() {
    return apiRequest('/contact-info');
}

/**
 * Update contact info (owner only)
 * @param {object} info - { email, phone, social_json, bio }
 * @returns {Promise}
 */
async function updateContactInfo(info) {
    return apiRequest('/contact-info', {
        method: 'PUT',
        body: JSON.stringify(info)
    });
}

/**
 * Get contact messages for the owner inbox
 * @param {number} page - Page number
 * @param {number} pageSize - Items per page
 * @returns {Promise}
 */
async function getContactMessages(page = 1, pageSize = 500) {
    return apiRequest(`/contact-messages?page=${page}&page_size=${pageSize}`);
}

/**
 * Delete a contact message
 * @param {number} id - Message ID
 * @returns {Promise}
 */
async function deleteContactMessage(id) {
    return apiRequest(`/contact-messages/${id}`, {
        method: 'DELETE'
    });
}

// ==================== FORMATTING ====================

/**
 * Format date to readable string
 * @param {string} dateString - ISO date string
 * @returns {string} - Formatted date
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

/**
 * Format relative time (e.g., "2 days ago")
 * @param {string} dateString - ISO date string
 * @returns {string} - Relative time
 */
function formatRelativeTime(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);
    
    if (diffDay > 30) return formatDate(dateString);
    if (diffDay > 0) return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`;
    if (diffHour > 0) return `${diffHour} hour${diffHour > 1 ? 's' : ''} ago`;
    if (diffMin > 0) return `${diffMin} minute${diffMin > 1 ? 's' : ''} ago`;
    return 'Just now';
}

/**
 * Truncate text with ellipsis
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} - Truncated text
 */
function truncateText(text, maxLength = 100) {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
}

// ==================== VALIDATION ====================

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean}
 */
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Validate file type and size
 * @param {File} file - File to validate
 * @returns {object} - { valid, error }
 */
function validateFile(file) {
    const allowedImageTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    const allowedVideoTypes = ['video/mp4', 'video/webm', 'video/quicktime'];
    const allowedTypes = [...allowedImageTypes, ...allowedVideoTypes];
    
    const maxImageSize = 10 * 1024 * 1024; // 10MB
    const maxVideoSize = 300 * 1024 * 1024; // 300MB
    
    if (!allowedTypes.includes(file.type)) {
        return {
            valid: false,
            error: 'Invalid file type. Allowed: JPEG, PNG, WebP, GIF, MP4, WebM, MOV'
        };
    }
    
    const isImage = allowedImageTypes.includes(file.type);
    const maxSize = isImage ? maxImageSize : maxVideoSize;
    const maxSizeMB = isImage ? '10MB' : '300MB';
    
    if (file.size > maxSize) {
        return {
            valid: false,
            error: `File too large. Maximum size for ${isImage ? 'images' : 'videos'} is ${maxSizeMB}.`
        };
    }
    
    return { valid: true };
}

// ==================== DRAG & DROP ====================

/**
 * Setup drag and drop handlers
 * @param {HTMLElement} element - Dropzone element
 * @param {function} onDrop - Callback when files are dropped
 */
function setupDragDrop(element, onDrop) {
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        element.addEventListener(eventName, preventDefaults, false);
    });
    
    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    ['dragenter', 'dragover'].forEach(eventName => {
        element.addEventListener(eventName, () => {
            element.classList.add('dragover');
        }, false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        element.addEventListener(eventName, () => {
            element.classList.remove('dragover');
        }, false);
    });
    
    element.addEventListener('drop', (e) => {
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            onDrop(files[0]);
        }
    }, false);
}

// ==================== LAZY LOADING ====================

/**
 * Create IntersectionObserver for lazy loading images
 * @param {string} selector - CSS selector for lazy images
 */
function setupLazyLoading(selector = 'img[data-src]') {
    if (!('IntersectionObserver' in window)) {
        // Fallback: load all images
        document.querySelectorAll(selector).forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        });
        return;
    }
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px 0px',
        threshold: 0.01
    });
    
    document.querySelectorAll(selector).forEach(img => {
        observer.observe(img);
    });
}

// ==================== DEBOUNCE ====================

/**
 * Debounce function calls
 * @param {function} func - Function to debounce
 * @param {number} wait - Milliseconds to wait
 * @returns {function}
 */
function debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==================== EXPORT ====================
// All utilities are available globally via window object
window.API_URL = API_URL;
window.setAuthToken = setAuthToken;
window.getAuthToken = getAuthToken;
window.clearAuthToken = clearAuthToken;
window.isAuthenticated = isAuthenticated;
window.apiRequest = apiRequest;
window.login = login;
window.logout = logout;
window.getPosts = getPosts;
window.getPost = getPost;
window.createPost = createPost;
window.updatePost = updatePost;
window.deletePost = deletePost;
window.submitContact = submitContact;
window.getContactInfo = getContactInfo;
window.updateContactInfo = updateContactInfo;
window.getContactMessages = getContactMessages;
window.deleteContactMessage = deleteContactMessage;
window.formatDate = formatDate;
window.formatRelativeTime = formatRelativeTime;
window.truncateText = truncateText;
window.isValidEmail = isValidEmail;
window.validateFile = validateFile;
window.setupDragDrop = setupDragDrop;
window.setupLazyLoading = setupLazyLoading;
window.debounce = debounce;
