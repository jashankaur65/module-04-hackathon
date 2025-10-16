// Get the form element
const form = document.getElementById('feedbackForm');

/* 
  Add submit event listener
  Prevent default submission
  Validate all input fields
*/
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Stop the form from submitting
    console.log('Form submission triggered');

    // Remove any previous error messages
    const errors = document.querySelectorAll('.error-message');
    errors.forEach(error => error.remove());

    let isValid = true; // Track overall form validity

    // ----------------------
    // Validate Full Name
    // ----------------------
    const fullName = document.getElementById('fullName');
    if (fullName.value.trim() === '') {
        showError(fullName, 'Please enter your full name');
        isValid = false;
    }

    // ----------------------
    // Validate Email
    // ----------------------
    const email = document.getElementById('email');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === '') {
        showError(email, 'Please enter your email');
        isValid = false;
    } else if (!emailPattern.test(email.value.trim())) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
    }

    // ----------------------
    // Validate Phone
    // ----------------------
    const phone = document.getElementById('phone');
    const phonePattern = /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/;
    if (phone.value.trim() === '') {
        showError(phone, 'Please enter your phone number');
        isValid = false;
    } else if (!phonePattern.test(phone.value.trim())) {
        showError(phone, 'Phone number must be in 123-456-7890 format');
        isValid = false;
    }

    // ----------------------
    // Validate Rating
    // ----------------------
    const rating = document.getElementById('rating');
    if (rating.value === '') {
        showError(rating, 'Please select a rating');
        isValid = false;
    }

    // ----------------------
    // Validate Comments
    // ----------------------
    const comments = document.getElementById('comments');
    if (comments.value.trim() === '') {
        showError(comments, 'Please enter your comments');
        isValid = false;
    }

    // ----------------------
    // Validate Terms Checkbox
    // ----------------------
    const agree = document.getElementById('agree');
    if (!agree.checked) {
        showError(agree, 'You must agree to the terms');
        isValid = false;
    }

    // ----------------------
    // If all validations pass
    // ----------------------
    if (isValid) {
        console.log('Feedback submitted successfully');
        alert('Thank you for your feedback!');
        form.reset(); // clear the form
    }
});

// Function to show error messages
function showError(input, message) {
    const error = document.createElement('div');
    error.className = 'error-message';
    error.innerText = message;

    if (input.type === 'checkbox') {
        input.parentElement.appendChild(error);
    } else {
        input.insertAdjacentElement('afterend', error);
    }
}

