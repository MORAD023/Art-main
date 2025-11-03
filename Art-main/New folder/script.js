
  const form = document.getElementById('loginForm');


  form.addEventListener('submit', function(event) {
    event.preventDefault(); 


    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();


    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }


    if (password.length < 8) {
      alert('Password must be at least 8 characters long.');
      return;
    }

  
    alert('Login successful!');
    form.reset(); 
  });