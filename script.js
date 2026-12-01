
document.addEventListener('DOMContentLoaded', function() {
    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const isActive = question.classList.contains('active');
            
            // Close all other answers
            document.querySelectorAll('.faq-question').forEach(q => {
                q.classList.remove('active');
                q.nextElementSibling.classList.remove('active');
            });
            
            // Toggle current answer
            if (!isActive) {
                question.classList.add('active');
                answer.classList.add('active');
            }
        });
    });
    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Form submission handler
    const form = document.querySelector('#contact form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = 'info@wellnessescapecoach.com';
            const subject = 'New Consultation Request';
            const formData = new FormData(form);
            const name = form.elements[0].value;
            const emailField = form.elements[1].value;
            const phone = form.elements[2].value;
            const age = form.elements[3].value;
            const fitness = form.querySelector('input[name="fitness"]:checked')?.value || 'Not specified';
            const goals = form.querySelector('textarea').value;
            
            const body = `Name: ${name}%0D%0AEmail: ${emailField}%0D%0APhone: ${phone}%0D%0AAge: ${age}%0D%0AFitness Level: ${fitness}%0D%0AGoals: ${goals}`;
            window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
        });
    }
});
