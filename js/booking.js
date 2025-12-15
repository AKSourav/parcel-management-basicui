function calculateCost() {
const bookingId = Math.floor(Math.random() * 100000000000);
localStorage.setItem('bookingId', bookingId);
window.location.href = 'payment.html';
return false;
}