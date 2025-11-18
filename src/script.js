function handleSearch(event) {
    event.preventDefault();
    const input = document.getElementById('trackingInput');
    const resultArea = document.getElementById('resultArea');
    const trackingId = input.value.trim().toUpperCase();

    if (!trackingId) {
        resultArea.innerHTML = `
            <svg class="result-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="color: #ef4444;">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <p style="color: #f87171; font-weight: 600;">Please enter a tracking ID</p>
        `;
        return;
    }

    // Simulate tracking lookup
    resultArea.innerHTML = `
        <svg class="result-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="color: #10b981;">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p style="color: #34d399; font-weight: 700; font-size: 1.375rem;">Tracking ID: ${trackingId}</p>
        <p style="color: #c4b5fd; margin-top: 1.5rem; font-weight: 500;">For real-time tracking updates, please contact our customer service team.</p>
        <p class="small" style="margin-top: 1rem; font-weight: 600;">📧 Email: tracking@zahidcargo.com</p>
        <p class="small" style="font-weight: 600;">📱 WhatsApp: +60 12-345 6789</p>
    `;
}

function showAdminMessage() {
    alert('Admin access is available through the full web application. Please contact IT support for credentials.');
}

// Auto-uppercase tracking input
document.addEventListener('DOMContentLoaded', function() {
    const trackingInput = document.getElementById('trackingInput');
    if (trackingInput) {
        trackingInput.addEventListener('input', function(e) {
            e.target.value = e.target.value.toUpperCase();
        });
    }
});
