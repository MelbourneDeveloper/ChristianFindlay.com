const safeFetch = async (url, options) => {
    try {
        return await fetch(url, options);
    } catch (error) {
        console.error('Fetch error:', error);
        return null;
    }
};

const handleFormSubmission = (formId) => {
    const form = document.getElementById(formId);
    if (!form) {
        console.warn(`Form with id "${formId}" not found`);
        return;
    }

    // Prevent the default form submission
    form.addEventListener('submit', async (e) => {
        // Always prevent default first to ensure no page refresh
        e.preventDefault();

        try {
            // Get the elements - try ID first (for contactForm), then fallback to class (for newsletterForm)
            const submitButton = form.querySelector('button[type="submit"]');
            
            let errorElement, successElement;
            
            // For contact form 
            if (formId === 'contactForm') {
                errorElement = document.getElementById('error');
                successElement = document.getElementById('success');
            } 
            // For newsletter form
            else if (formId === 'newsletterForm') {
                errorElement = document.getElementById('newsletter-error');
                successElement = document.getElementById('newsletter-success');
            }
            
            // Fallback to class selector if IDs aren't found
            if (!errorElement) errorElement = form.querySelector('.error-message');
            if (!successElement) successElement = form.querySelector('.success-message');

            const setDisplayState = (element, state) => {
                if (element) element.style.display = state ? 'block' : 'none';
            };

            // Toggle the elements
            const toggleElements = (state) => {
                setDisplayState(successElement, state === 'success');
                setDisplayState(errorElement, state === 'error');
            };

            // Reset the submit button
            const resetSubmitButton = () => {
                if (submitButton) {
                    submitButton.classList.remove('loading');
                    submitButton.disabled = false;
                }
            }

            toggleElements('none');

            if (submitButton) {
                submitButton.classList.add('loading');
                submitButton.disabled = true;
            }

            const formData = new FormData(form);

            if (typeof window !== 'undefined') {
                formData.set('page', window.location.pathname);
            }
            formData.set('submission_time', new Date().toISOString());

            // Get the token
            let token;
            try {
                token = window.turnstile.getResponse();
            } catch (err) {
                console.error('Error getting Turnstile response:', err);
                resetSubmitButton();
                toggleElements('error');
                return;
            }
            
            if (!token) {
                resetSubmitButton();
                alert('Please complete the Turnstile challenge');
                return;
            }

            formData.append('turnstileToken', token);

            // Submit the form
            const response = await safeFetch('https://forms-7fa3jw7jhq-uc.a.run.app/api/submit-form', {
                method: 'POST',
                body: formData,
                credentials: 'include'
            });

            if (response?.ok) {
                form.reset();
                try {
                    window.turnstile.reset();
                } catch (err) {
                    console.error('Error resetting Turnstile:', err);
                }
                toggleElements('success');
            } else {
                toggleElements('error');
            }
            resetSubmitButton();
        } catch (error) {
            console.error('Form submission error:', error);
            const errorElement = form.querySelector('.error-message');
            if (errorElement) errorElement.style.display = 'block';
            
            const submitButton = form.querySelector('button[type="submit"]');
            if (submitButton) {
                submitButton.classList.remove('loading');
                submitButton.disabled = false;
            }
        }
    });
};

document.addEventListener('DOMContentLoaded', function () {
    // Handle contact form
    handleFormSubmission('contactForm');

    // Handle newsletter forms
    handleFormSubmission('newsletterForm');
});