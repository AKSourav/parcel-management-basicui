function loginUser() {
const role = document.getElementById('role').value;
const user = document.getElementById('userId').value;
localStorage.setItem('username', user);


if (role === 'customer') {
window.location.href = 'customer-home.html';
} else {
window.location.href = 'officer-home.html';
}
return false;
}