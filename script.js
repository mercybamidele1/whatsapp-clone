const phoneInput = document.getElementById('phone');
const getStartedButton = document.getElementById('get');

if (getStartedButton) {
    getStartedButton.addEventListener('click', function() {
        if (phoneInput && phoneInput.value.length !== 11) {
            alert('Please enter a valid phone number with at least 10 digits.');
            return;
        }
    });
}
