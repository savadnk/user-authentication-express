
document.addEventListener('DOMContentLoaded', () => {
    // REGISTER
    let registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.onsubmit = async function (e) {
            e.preventDefault();
            let form = new FormData(e.target);
            let body = Object.fromEntries(form.entries());
            let res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });
            let result = await res.json();
            alert(result.message || 'Success');
            if (res.ok) {
                window.location.href = '/login.html';
            }
        };
    }

    // if (registerForm) {
    //     let loginLink = document.getElementById('loginLink');
    //     if (localStorage.getItem('token')) {
    //         loginLink.innerHTML = `<p>Already have an account? <a href="/login.html">Login</a></p>`;
    //     }
    // }

    // LOGIN
    let loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.onsubmit = async function (e) {
            e.preventDefault();
            let form = new FormData(e.target);
            let body = Object.fromEntries(form.entries());
            let res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });
            let result = await res.json();
            if (result.token) {
                localStorage.setItem('token', result.token);
                window.location.href = '/profile.html';
            } else {
                alert(result.message || 'Login failed');
            }
        };
    }



    // PROFILE
    let profileDiv = document.getElementById('profile');
    if (profileDiv) {
        (async function () {
            let token = localStorage.getItem('token');
            if (!token) {
                window.location.href = '/login.html';
                return;
            }
            let res = await fetch('/api/auth/profile', {
                headers: { Authorization: 'Bearer ' + token }
            });
            let data = await res.json();
            if (res.ok) {
                profileDiv.innerHTML = `
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>`;
            } else {
                alert(data.message || 'Unauthorized');
                window.location.href = '/login.html';
            }
        })();
    }
});
