// Toggle FAQ Items
function toggleFaq(element) {
    const faqItem = element.parentElement;
    faqItem.classList.toggle('active');
}

// Form Submission
document.addEventListener('DOMContentLoaded', function() {
    const reservaForm = document.getElementById('reservaForm');
    const contatoForm = document.getElementById('contatoForm');

    if (reservaForm) {
        reservaForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Obrigado! Sua reserva foi enviada. Entraremos em contato em breve.');
            reservaForm.reset();
        });
    }

    if (contatoForm) {
        contatoForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Obrigado! Sua mensagem foi recebida. Responderemos em breve.');
            contatoForm.reset();
        });
    }
});

// Smooth Scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Close FAQ when clicking outside
document.addEventListener('click', function(event) {
    if (!event.target.closest('.faq-item')) {
        document.querySelectorAll('.faq-item.active').forEach(item => {
            if (!event.target.closest('.faq-question')) {
                item.classList.remove('active');
            }
        });
    }
});