import './Contact.css'

export default function Contact() {
  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('name')
    const subject = data.get('subject')
    const message = `Olá! Meu nome é ${name}. Gostaria de conversar sobre: ${subject}.`
    window.open(`https://wa.me/5581995438654?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="section contact-section" id="contato">
      <div className="container">
        <div className="contact-heading">
          <span className="section-kicker">Contato</span>
          <h2 className="section-title">Vamos conversar sobre sua necessidade jurídica?</h2>
          <p>Apresente sua situação ao escritório e saiba como funciona a avaliação inicial do seu caso.</p>
        </div>
        <div className="contact-grid">
          <div className="contact-intro">
            <div className="contact-details">
              <a className="contact-phone" href="tel:+5581995438654"><span aria-hidden="true">↗</span> (81) 99543-8654</a>
              <a className="contact-email" href="mailto:eduardoeulalio.adv@gmail.com">eduardoeulalio.adv@gmail.com</a>
              <a className="contact-whatsapp" href="https://wa.me/5581995438654" target="_blank" rel="noreferrer">Falar no WhatsApp ↗</a>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>Seu nome<input name="name" required placeholder="Como podemos chamar você?" /></label>
              <label>Assunto<textarea name="subject" rows="4" required placeholder="Conte brevemente como podemos ajudar." /></label>
              <button className="button" type="submit">Enviar pelo WhatsApp <span>↗</span></button>
              <small>Ao continuar, você será direcionado ao WhatsApp do escritório.</small>
            </form>
          </div>
          <div className="contact-profile">
            <img src="/images/eduardo-sentado.jpg" alt="Eduardo Eulálio, advogado" loading="lazy" />
            <div className="contact-profile-caption">
              <strong>Eduardo Eulálio</strong>
              <span>Advogado · OAB/PE 50.346</span>
            </div>
          </div>
        </div>
        <p className="contact-location">Atendimento em Paulista/PE e Região Metropolitana do Recife, com possibilidade de atendimento online em todo o Brasil.</p>
      </div>
    </section>
  )
}
