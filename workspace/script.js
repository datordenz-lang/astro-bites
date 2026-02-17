document.addEventListener('DOMContentLoaded',function(){
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const messageEls = document.querySelectorAll('#message');

  if(loginForm){
    const message = loginForm.querySelector('#message');
    loginForm.addEventListener('submit', function(e){
      e.preventDefault();
      message.textContent = '';
      message.className = 'message';

      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;

      if(!email || !password){
        showError('Please fill in both fields.', message);
        return;
      }

      // Example client-side check (demo only)
      const demoEmail = 'user@example.com';
      const demoPass = 'password123';

      if(email === demoEmail && password === demoPass){
        showSuccess('Signed in successfully — demo only.', message);
        sessionStorage.setItem('demo_token', 'signed_in');
        setTimeout(()=>{ window.location.href = '#'; },600);
      } else {
        showError('Invalid email or password. Try: user@example.com / password123', message);
      }
    });
  }

  if(signupForm){
    const message = signupForm.querySelector('#message');
    signupForm.addEventListener('submit', function(e){
      e.preventDefault();
      message.textContent = '';
      message.className = 'message';

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;

      if(!name || !email || !password){
        showError('Please complete all fields.', message);
        return;
      }

      // Demo: store a simple user object in localStorage (for demo only)
      const user = { name, email };
      localStorage.setItem('demo_user', JSON.stringify(user));
      showSuccess('Account created — you can now sign in.', message);
      setTimeout(()=>{ window.location.href = 'index.html'; },900);
    });
  }

  function showError(text, el){
    const target = el || document.querySelector('#message');
    if(!target) return;
    target.textContent = text;
    target.classList.add('error');
  }
  function showSuccess(text, el){
    const target = el || document.querySelector('#message');
    if(!target) return;
    target.textContent = text;
    target.classList.add('success');
  }
});
