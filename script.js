// Script untuk mengirim pesan kontak (dummy, tanpa backend)
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('formMessage').innerHTML = 
        "<p>Terima kasih, pesan anda telah terkirim!</p>";
    this.reset();
});