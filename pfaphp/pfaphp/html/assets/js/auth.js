document.addEventListener('DOMContentLoaded', function () {
    const API = {
        login: 'php/login.php',
        checkQuestion: 'php/check_question.php',
        verifyAnswer: 'php/verify_answer.php',
        resetPassword: 'php/reset_password.php'
    };

    // 1. Toggle car fields - with null check
    window.toggleCarFields = function () {
        const role = document.getElementById('register-role');
        const carFields = document.getElementById('car-fields');
        if (role && carFields) {
            carFields.style.display = (role.value === 'CAR_OWNER') ? 'block' : 'none';
        }
    };

    // 2. Login form handler - with null check
    const loginForm = document.getElementById('login-form');
    const loginMessage = document.getElementById('login-message');

    if (loginForm) {
        loginForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            
            const formData = new FormData(loginForm);
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            
            try {
                const response = await fetch('php/login.php', {
                    method: 'POST',
                    body: formData
                });

                const data = await response.json();
                
                if (data.success) {
                    loginMessage.textContent = 'Login successful! Redirecting...';
                    loginMessage.style.color = 'green';
                    loginMessage.classList.remove('hidden-message');
                    
                    // Add delay before redirect
                    setTimeout(() => {
                        window.location.href = data.redirectUrl;
                    }, 1500);
                } else {
                    throw new Error(data.message || 'Login failed');
                }
            } catch (error) {
                loginMessage.textContent = error.message;
                loginMessage.style.color = 'red';
                loginMessage.classList.remove('hidden-message');
                submitBtn.disabled = false;
            }
        });
    }

    // 3. Password reset handler
    const resetForm = document.getElementById('reset-form');
    if (resetForm) {
        resetForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            await handlePasswordReset();
        });
    }

    async function handlePasswordReset() {
        const email = document.getElementById('reset-email')?.value.trim();
        if (!email) return;

        try {
            const response = await fetch(API.checkQuestion, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });
            const data = await response.json();

            if (!data.success) throw new Error(data.message || 'Email not found');

            showQuestionForm(email, data.question);
        } catch (error) {
            console.error('Reset error:', error);
            alert(error.message);
        }
    }

    function showQuestionForm(email, question) {
        const resetForm = document.getElementById('reset-form');
        if (!resetForm) return;

        resetForm.innerHTML = `
            <form id="question-form">
                <label>${question}</label>
                <input type="text" id="answer" required>
                <button type="submit">Submit Answer</button>
            </form>
        `;

        const questionForm = document.getElementById('question-form');
        questionForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            await handleAnswerVerification(email);
        });
    }

    async function handleAnswerVerification(email) {
        const answer = document.getElementById('answer')?.value.trim();
        if (!answer) return;

        try {
            const response = await fetch(API.verifyAnswer, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, answer })
            });
            const data = await response.json();

            if (!data.success) throw new Error(data.message || 'Incorrect answer');

            showPasswordResetForm(email);
        } catch (error) {
            console.error('Verification error:', error);
            alert(error.message);
        }
    }

    function showPasswordResetForm(email) {
        const resetForm = document.getElementById('reset-form');
        if (!resetForm) return;

        resetForm.innerHTML = `
            <form id="new-password-form">
                <label>New Password</label>
                <input type="password" id="new-password" required minlength="8">
                <label>Confirm Password</label>
                <input type="password" id="confirm-password" required minlength="8">
                <button type="submit">Update Password</button>
            </form>
        `;

        const passwordForm = document.getElementById('new-password-form');
        passwordForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            await handlePasswordUpdate(email);
        });
    }

    async function handlePasswordUpdate(email) {
        const newPassword = document.getElementById('new-password')?.value;
        const confirmPassword = document.getElementById('confirm-password')?.value;

        if (newPassword !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        try {
            const response = await fetch(API.resetPassword, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password: newPassword })
            });
            const data = await response.json();

            if (!data.success) throw new Error(data.message || 'Password update failed');

            alert('Password updated successfully!');
            window.location.href = data.redirectUrl || 'login.html';
        } catch (error) {
            console.error('Update error:', error);
            alert(error.message);
        }
    }
});
