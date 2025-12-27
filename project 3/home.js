function navigate(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active-page'));
    document.getElementById(pageId).classList.add('active-page');
}

function scrollToBMI() {
    navigate('home');
    document.getElementById('bmi-section').scrollIntoView({ behavior: 'smooth' });
}

