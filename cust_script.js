const custSubmit = document.querySelector('.customer-form');
custSubmit. addEventListener('submit', function (event) {
  event.preventDefault();

const code = document.getElementById('code').value;
  console.log('customer code:', code);

  fetch('http://localhost:3000/cust', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ cust: code }),
  })
  .then(response => {
      if (response.ok) {
        return response.json();
      } else {
        throw new Error('customer code failed');
      }
    })
    .then(data => {
      console.log('code received:', data);
      // Redirect or show success message
    })
    .catch(error => {
      console.error('Error:', error);
      // Show error message to user
    });
});
