
const form = document.getElementById('employee-form');
const employeeList = document.querySelector('.employee-list');

// On form submit
form.addEventListener('submit', function (e) {
  e.preventDefault();

  // Getting values from  inputs
  const name = document.getElementById('name').value;
  const position = document.getElementById('tittle').value;
  const email = document.getElementById('email').value;

  const employee = {
    name,
    email,
    position
  };

  // POST method 
  fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(employee)
  })
    .then(res => res.json())
    .then(data => {
      // Add new Employee to DOM
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <h3>${data.name || name}</h3>
        <p><strong>Email:</strong> ${data.email || email}</p>
        <p><strong>Position:</strong> ${position}</p>
        <p><em>Added ID: ${data.id}</em></p>
      `;
      employeeList.appendChild(card);

      // Clear input fields after add
      form.reset();
    })
    .catch(error => {
      console.error('Error:', error);
      alert('Failed to add employee');
    });
});
