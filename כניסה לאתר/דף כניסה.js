
// פונקציה ליצירת טופס התחברות
function createLoginForm() {
    const loginDiv = document.createElement('div');
    loginDiv.className = 'container';
    loginDiv.id = 'login-form';

    const header = document.createElement('h2');
    header.textContent = 'התחברות';
    loginDiv.appendChild(header);

    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.id = 'login-name';
    nameInput.className = 'input-field';
    nameInput.placeholder = 'שם';
    nameInput.required = true;
    loginDiv.appendChild(nameInput);

    const passwordInput = document.createElement('input');
    passwordInput.type = 'password';
    passwordInput.id = 'login-password';
    passwordInput.className = 'input-field';
    passwordInput.placeholder = 'סיסמה';
    passwordInput.required = true;
    loginDiv.appendChild(passwordInput);

    const loginButton = document.createElement('button');
    loginButton.className = 'button';
    loginButton.id = 'login-btn';
    loginButton.textContent = 'התחבר';
    loginButton.onclick = handleLogin;
    loginDiv.appendChild(loginButton);

    const toggleToRegister = document.createElement('div');
    toggleToRegister.className = 'toggle';
    toggleToRegister.id = 'show-register';
    toggleToRegister.textContent = 'הרשמה';
    toggleToRegister.onclick = toggleForms;
    loginDiv.appendChild(toggleToRegister);

    document.body.appendChild(loginDiv);
}

// פונקציה ליצירת טופס הרשמה
function createRegisterForm() {
    const registerDiv = document.createElement('div');
    registerDiv.id = 'register-form';
    registerDiv.className = 'container hidden';

    const header = document.createElement('h2');
    header.textContent = 'הרשמה';
    registerDiv.appendChild(header);

    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.id = 'register-name';
    nameInput.className = 'input-field';
    nameInput.placeholder = 'שם';
    nameInput.required = true;
    registerDiv.appendChild(nameInput);

    const emailInput = document.createElement('input');
    emailInput.type = 'text';
    emailInput.id = 'register-email';
    emailInput.className = 'input-field';
    emailInput.placeholder = 'מייל';
    emailInput.required = true;
    registerDiv.appendChild(emailInput);

    const passwordInput = document.createElement('input');
    passwordInput.type = 'password';
    passwordInput.id = 'register-password';
    passwordInput.className = 'input-field';
    passwordInput.placeholder = 'סיסמה';
    passwordInput.required = true;
    registerDiv.appendChild(passwordInput);

    const registerButton = document.createElement('button');
    registerButton.className = 'button';
    registerButton.id = 'register-btn';
    registerButton.textContent = 'הרשם';
    registerButton.onclick = handleRegistration;
    registerDiv.appendChild(registerButton);

    const toggleToLogin = document.createElement('div');
    toggleToLogin.className = 'toggle';
    toggleToLogin.id = 'show-login';
    toggleToLogin.textContent = 'חזרה להתחברות';
    toggleToLogin.onclick = toggleForms;
    registerDiv.appendChild(toggleToLogin);

    document.body.appendChild(registerDiv);
}

// פונקציה להחלפת טפסים
function toggleForms() {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    loginForm.classList.toggle('hidden');
    registerForm.classList.toggle('hidden');
}

// פונקציה לטיפול בהרשמה
function handleRegistration() {
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;

    const user = {
        name: name,
        email: email,
        password: password
    };

    // שמירה ב-Local Storage
    let users = JSON.parse(localStorage.getItem('users')) || [];
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));

    alert('הרשמה הצליחה!');

    // ניקוי השדות
    document.getElementById('register-name').value = '';
    document.getElementById('register-email').value = '';
    document.getElementById('register-password').value = '';
}

// פונקציה לטיפול בהתחברות
function handleLogin() {
    const name = document.getElementById('login-name').value;
    const password = document.getElementById('login-password').value;

    const users = JSON.parse(localStorage.getItem('users')) || [];

    const user = users.find(user => user.name === name && user.password === password);

    if (user) {
        alert('התחברות הצליחה!');
        // העברה לדף משחקים
        window.location.href = '../ראשי משחקים.html'; 
    } else {
        alert('שם משתמש או סיסמה שגויים!');
    }

    // ניקוי השדות
    document.getElementById('login-name').value = '';
    document.getElementById('login-password').value = '';
}

// קריאה לפונקציות ליצירת הטפסים
createLoginForm();
createRegisterForm();