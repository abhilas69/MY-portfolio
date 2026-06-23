document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const data = {
      name: formData.get('name') || '',
      email: formData.get('email') || '',
      subject: formData.get('subject') || '',
      message: formData.get('message') || ''
    };

    const endpoint = 'https://formsubmit.co/ajax/abhilas.mohpatra@gmail.com';
    const body = {
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message
    };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(body)
      });

      const result = await response.json();

      if (response.ok) {
        alert('Message sent successfully. Thank you!');
        contactForm.reset();
      } else {
        throw new Error(result.message || 'Form submission failed');
      }
    } catch (error) {
      const mailtoUrl = `mailto:abhilas.mohpatra@gmail.com?subject=${encodeURIComponent(
        data.subject
      )}&body=${encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`)}`;

      alert('Automatic email sending failed. A new email window will open instead.');
      window.location.href = mailtoUrl;
    }
  });
});
