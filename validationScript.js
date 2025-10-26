    // JavaScript code for form validation

	// Prevent form from submitting
  myForm.addEventListener('submit', (event) => {
    event.preventDefault();
      // Retrieve the input field value
      const inputField = document.getElementById('inputField');
      const inputValue = inputField.value;
      // Regular expression pattern for alphanumeric input
      const regex = /^[a-zA-Z0-9]*$/;

      // Check if the input value matches the pattern
      if (regex.test(inputValue)) {
        // Valid input: display confirmation and submit the form
        alert('Valid input!');
        // Invalid input: display error message
      } else {
        alert('Invalid format! Only alphanumeric values are allowed');
      }
    });