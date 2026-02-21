document.addEventListener('DOMContentLoaded', function () {
   
    const form = document.getElementById('newsletter-form');

    const emailInput = document.getElementById('email');

    const checkboxInput = document.getElementById('checkbox');

    const messageConteiner = document.getElementById('message-conteiner');

    form.addEventListener('submit', function (event) {
    
        event.preventDefault();
    
        const emailValue = emailInput.value.trim();

        const checkboxValue = checkboxInput.checked;

        if(!isValidEmail(emailValue))
        {

            alert('Please enter a valid email!');
            
        }

        else if(!checkboxValue)
        {

            alert('Please select the checkbox to subscribe to our newsletter!');

        }

        else
        {

            alert('Thank you for subscribing to our newsletter!');

        }

    });

    function isDataValid(email)
    {

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]$/;

        return emailRegex.test(email);

    }

});