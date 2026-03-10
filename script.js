// ================= CONTACT FORM HANDLER =================
// Currently shows a confirmation message
// You can later connect this to backend / email / WhatsApp

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you! Your request has been submitted. We’ll contact you soon.");
    this.reset();
});
