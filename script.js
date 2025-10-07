 const validUsers = [
            { email: "user@example.com", password: "Password123" },
            { email: "test@domain.com", password: "SecurePass456" },
            { email: "john.doe@email.com", password: "John123!" }
        ];

        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const remember = document.getElementById('remember').checked;
            
          
            if (!email || !password) {
                showToast('Please fill in all fields', 'error');
                document.getElementById('loginForm').style.animation = 'shake 0.5s';
                setTimeout(() => {
                    document.getElementById('loginForm').style.animation = '';
                }, 500);
                return;
            }
            
            
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                showToast('Please enter a valid email address', 'error');
                return;
            }
            
           
            const user = validUsers.find(u => u.email === email && u.password === password);
            
            if (user) {
               
                showToast('Login successful! Redirecting to secure area...', 'success');
                
                
                setTimeout(() => {
                   
                    alert('Login successful! Welcome to your secure area.');
                  
                    document.getElementById('loginForm').reset();
                }, 2000);
            } else {
               
                showToast('Invalid email or password. Please try again.', 'error');
                document.getElementById('loginForm').style.animation = 'shake 0.5s';
                setTimeout(() => {
                    document.getElementById('loginForm').style.animation = '';
                }, 500);
            }
        });
        
        
        document.getElementById('password').addEventListener('input', function() {
            const password = this.value;
            const strengthMeter = document.getElementById('strengthMeter');
            let strength = 0;
            
            if (password.length > 0) {
             
                if (password.length > 7) strength += 25;
                if (/[A-Z]/.test(password)) strength += 25;
                if (/[0-9]/.test(password)) strength += 25;
                if (/[^A-Za-z0-9]/.test(password)) strength += 25;
                
                 strengthMeter.style.width = strength + '%';
                
               // 
                if (strength < 50) {
                    strengthMeter.style.background = '#f44336'; 
                } else if (strength < 75) {
                    strengthMeter.style.background = '#ff9800'; 
                } else {
                    strengthMeter.style.background = '#4caf50'; 
                }
            } else {
                strengthMeter.style.width = '0';
            }
        });
        
        document.getElementById('forgotPassword').addEventListener('click', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            
            if (!email) {
                showToast('Please enter your email first', 'error');
                return;
            }
            
            showToast('Password reset instructions sent to your email', 'success');
        });
        
       
        document.getElementById('signUp').addEventListener('click', function(e) {
            e.preventDefault();
            showToast('Registration feature coming soon!', 'error');
        });
        
       
        function showToast(message, type) {
            const toast = document.getElementById('toast');
            const toastMessage = document.getElementById('toastMessage');
            
            toastMessage.textContent = message;
            toast.className = 'toast ' + type;
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }
        
      
        const inputs = document.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.querySelector('i').style.color = '#1a2a6c';
            });
            
            input.addEventListener('blur', () => {
                input.parentElement.querySelector('i').style.color = '#777';
            });
        });