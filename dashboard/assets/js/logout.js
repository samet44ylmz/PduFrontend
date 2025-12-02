/**
 * Logout script
 * This script handles user logout by clearing the authentication token
 */

function logout() {
  // Clear the authentication token from localStorage
  localStorage.removeItem('token');
  
  // Redirect to the login page
  window.location.href = 'auth-login.html';
}