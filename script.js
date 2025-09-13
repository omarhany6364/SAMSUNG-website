document.addEventListener('DOMContentLoaded', () => {
    const paymentOptions = document.querySelectorAll('input[name="paymentMethod"]');
    const paymentDetailsSections = document.querySelectorAll('.payment-method-details');

    function showPaymentDetails(method) {
        paymentDetailsSections.forEach(section => {
            section.style.display = 'none';
        });
        const targetSection = document.getElementById(`${method}Details`);
        if (targetSection) {
            targetSection.style.display = 'block'; 
        }
    }

    
    const initialChecked = document.querySelector('input[name="paymentMethod"]:checked');
    if (initialChecked) {
        showPaymentDetails(initialChecked.value);
    }

    paymentOptions.forEach(option => {
        option.addEventListener('change', (event) => {
            showPaymentDetails(event.target.value);
        });
    });
});