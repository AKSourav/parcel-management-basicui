window.onload = function () {
const user = localStorage.getItem('username');
if (document.getElementById('user')) {
document.getElementById('user').innerText = user;
}
};


function logout() {
localStorage.clear();
window.location.href = '../index.html';
}