function getUser() {
    return JSON.parse(localStorage.getItem('user'));
}

function isLoggedIn() {
    return !!getUser();
}

function logout() {
    localStorage.removeItem('user');
    window.location.reload();
}