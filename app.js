// ===========================
// SUPABASE CONFIGURATION
// ===========================
// Replace these with your actual Supabase project credentials
const SUPABASE_URL = 'YOUR_SUPABASE_URL'; // e.g., 'https://xxxxx.supabase.co'
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

// Initialize Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ===========================
// GLOBAL VARIABLES
// ===========================
let currentLatitude = null;
let currentLongitude = null;

// ===========================
// DOM ELEMENTS
// ===========================
const form = document.getElementById('faultForm');
const getLocationBtn = document.getElementById('getLocationBtn');
const submitBtn = document.getElementById('submitBtn');
const coordinatesSpan = document.getElementById('coordinates');
const statusMessage = document.getElementById('statusMessage');
const locationInput = document.getElementById('location');

// ===========================
// GEOLOCATION FUNCTIONS
// ===========================

/**
 * Get user's current geolocation coordinates
 */
function getUserLocation() {
    // Check if geolocation is supported
    if (!navigator.geolocation) {
        showStatus('Geolocation is not supported by your browser', 'error');
        return;
    }

    // Disable button and show loading state
    getLocationBtn.disabled = true;
    getLocationBtn.textContent = '📍 Getting location...';

    // Get current position
    navigator.geolocation.getCurrentPosition(
        // Success callback
        (position) => {
            currentLatitude = position.coords.latitude;
            currentLongitude = position.coords.longitude;
            
            // Update UI
            coordinatesSpan.textContent = `📍 Lat: ${currentLatitude.toFixed(6)}, Lng: ${currentLongitude.toFixed(6)}`;
            coordinatesSpan.classList.add('active');
            
            // Optionally, you can use reverse geocoding here to get address
            // For now, we'll just show the coordinates
            locationInput.value = `${currentLatitude.toFixed(6)}, ${currentLongitude.toFixed(6)}`;
            
            showStatus('Location captured successfully!', 'success');
            
            // Re-enable button
            getLocationBtn.disabled = false;
            getLocationBtn.textContent = '📍 Location Captured ✓';
        },
        // Error callback
        (error) => {
            let errorMessage = 'Unable to get location. ';
            
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    errorMessage += 'Please allow location access.';
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMessage += 'Location information unavailable.';
                    break;
                case error.TIMEOUT:
                    errorMessage += 'Request timed out.';
                    break;
                default:
                    errorMessage += 'An unknown error occurred.';
            }
            
            showStatus(errorMessage, 'error');
            
            // Re-enable button
            getLocationBtn.disabled = false;
            getLocationBtn.textContent = '📍 Get My Location';
        },
        // Options
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}

// ===========================
// SUPABASE FUNCTIONS
// ===========================

/**
 * Submit fault report to Supabase
 * Table structure expected:
 * - id (uuid, primary key)
 * - issue_type (text)
 * - description (text)
 * - latitude (float8)
 * - longitude (float8)
 * - reporter_name (text, nullable)
 * - reporter_contact (text, nullable)
 * - status (text, default: 'pending')
 * - created_at (timestamp with time zone)
 */
async function submitFaultReport(formData) {
    try {
        // Disable submit button
        submitBtn.disabled = true;
        submitBtn.textContent = '🚀 Submitting...';

        const { data, error } = await supabase
            .from('fault_reports') // Your table name
            .insert([
                {
                    issue_type: formData.issueType,
                    description: formData.description,
                    latitude: formData.latitude,
                    longitude: formData.longitude,
                    reporter_name: formData.reporterName || null,
                    reporter_contact: formData.reporterContact || null,
                    status: 'pending'
                }
            ])
            .select();

        if (error) {
            throw error;
        }

        // Success
        showStatus('✅ Report submitted successfully! Thank you for helping your community.', 'success');
        
        // Reset form
        form.reset();
        currentLatitude = null;
        currentLongitude = null;
        coordinatesSpan.textContent = '📍 No location captured';
        coordinatesSpan.classList.remove('active');
        getLocationBtn.textContent = '📍 Get My Location';
        locationInput.value = '';

        return data;

    } catch (error) {
        console.error('Error submitting report:', error);
        showStatus(`❌ Error: ${error.message}`, 'error');
    } finally {
        // Re-enable submit button
        submitBtn.disabled = false;
        submitBtn.textContent = '🚀 Submit Report';
    }
}

// ===========================
// UTILITY FUNCTIONS
// ===========================

/**
 * Show status message to user
 */
function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = `status-message show ${type}`;
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        statusMessage.classList.remove('show');
    }, 5000);
}

// ===========================
// EVENT LISTENERS
// ===========================

// Get location button click
getLocationBtn.addEventListener('click', getUserLocation);

// Form submission
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Get form values
    const formData = {
        issueType: document.getElementById('issueType').value,
        description: document.getElementById('description').value,
        latitude: currentLatitude,
        longitude: currentLongitude,
        reporterName: document.getElementById('reporterName').value,
        reporterContact: document.getElementById('reporterContact').value
    };

    // Validate required fields
    if (!formData.issueType || !formData.description) {
        showStatus('Please fill in all required fields', 'error');
        return;
    }

    // Optional: Warn if no location captured
    if (!formData.latitude || !formData.longitude) {
        const confirmSubmit = confirm('No location captured. Submit anyway?');
        if (!confirmSubmit) return;
    }

    // Submit to Supabase
    await submitFaultReport(formData);
});

// ===========================
// INITIALIZATION
// ===========================
console.log('Municipal Fault Reporter initialized');
console.log('Remember to update your Supabase credentials in app.js');
