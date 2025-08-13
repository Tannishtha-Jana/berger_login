const skuSubmit = document.querySelector('.sku-form');
skuSubmit. addEventListener('submit', function (event) {
  event.preventDefault();

const sku = document.getElementById('sku').value;
  console.log('sku:', sku);

  fetch('http://localhost:3000/sku', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ sku }),
  })
  .then(response => {
      if (response.ok) {
        return response.json();
      } else {
        throw new Error('sku failed');
      }
    })
    .then(data => {
      console.log('sku received:', data);
      // Redirect or show success message
    })
    .catch(error => {
      console.error('Error:', error);
      // Show error message to user
    });
});
