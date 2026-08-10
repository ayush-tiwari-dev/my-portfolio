function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <span className="contact-label">GET IN TOUCH</span>

        <h2>Let's Work Together</h2>

        <p>
          Have a project in mind or looking for a developer?
          I'd love to hear about it and discuss how I can help.
        </p>

        <div className="contact-buttons">

<a
  href="mailto:krishnatiwari012002@gmail.com"
  className="btn primary-btn"
>
  Email Me
</a>

<a
  href="https://wa.me/919569258966"
  target="_blank"
  rel="noopener noreferrer"
  className="btn whatsapp-btn"
>
  WhatsApp Me
</a>

          <a
            href="https://github.com/ayush-tiwari-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="btn secondary-btn"
          >
            GitHub
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;