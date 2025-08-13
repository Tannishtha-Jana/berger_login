const loginForm = document.querySelector('.login-card');

loginForm.addEventListener('submit', function (event) {
  event.preventDefault(); // Prevents the default form submission (page reload)

  // Get the input values
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  // You can now use `username` and `password` to send a request to the backend
  console.log('Username:', username);
  console.log('Password:', password);

  // Example: Sending POST request using fetch
  fetch('http://localhost:3000/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  })
    .then(response => {
      if (response.ok) {
        return response.json();
      } else {
        throw new Error('Login failed');
      }
    })
    .then(data => {
      console.log('Login success:', data);
      // Redirect or show success message
    })
    .catch(error => {
      console.error('Error:', error);
      // Show error message to user
    });
});