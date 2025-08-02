import React from 'react';

function Contact() {
  return (
    <section className="mb-5">
      <h2>Contacto</h2>
      <ul className="list-unstyled">
        <li><strong>Email:</strong> frivblon@gmail.com</li>
        <li><strong>WhatsApp:</strong> 4446271158</li>
        <li>
          <strong>GitHub:</strong>{' '}
          <a href="https://github.com/frivblon" target="_blank" rel="noreferrer">
            github.com/frivblon
          </a>
        </li>
      </ul>
    </section>
  );
}

export default Contact;
