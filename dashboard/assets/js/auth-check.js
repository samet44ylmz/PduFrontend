/**
 * Authentication check script
 * This script should be included in all protected pages to ensure users are logged in
 */

(function() {
  // Check if user is authenticated
  const token = localStorage.getItem('token');
  
  // If no token is found, redirect to login page
  if (!token) {
    window.location.href = 'auth-login.html';
    return;
  }
  
  // Additional check: Verify that the token is not an empty string
  if (token.trim() === '') {
    localStorage.removeItem('token'); // Clean up invalid token
    window.location.href = 'auth-login.html';
    return;
  }
  
  // Optional: You can also verify the token with the server here
  // For better security, you might want to make an API call to verify the token
  // is still valid and hasn't expired
})();