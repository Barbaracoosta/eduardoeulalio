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
          <h2 className="section-title">Vamos conversar?</h2>
          <p>Estamos à disposição para ouvir sua situação e orientar os próximos passos.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-content">
            <div className="contact-channels" aria-label="Canais de contato">
              <a href="tel:+5581995438654"><span className="contact-channel-icon" aria-hidden="true">☎</span><span><small>Telefone</small><strong>(81) 99543-8654</strong></span></a>
              <a href="mailto:eduardoeulalio.adv@gmail.com"><span className="contact-channel-icon" aria-hidden="true">✉</span><span><small>E-mail</small><strong>eduardoeulalio.adv@gmail.com</strong></span></a>
              <a href="https://www.instagram.com/eduardoeulalio.adv/" target="_blank" rel="noopener noreferrer"><span className="contact-channel-icon" aria-hidden="true">◎</span><span><small>Instagram</small><strong>@eduardoeulalio.adv</strong></span></a>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-heading">
                <strong>Envie sua mensagem</strong>
                <span>Preencha os campos para continuar pelo WhatsApp.</span>
              </div>
              <label>Seu nome<input name="name" required placeholder="Como podemos chamar você?" /></label>
              <label>Como podemos ajudar?<textarea name="subject" rows="3" required placeholder="Conte brevemente sobre sua necessidade." /></label>
              <button className="button" type="submit">Enviar pelo WhatsApp <span>↗</span></button>
              <small>Você será direcionado ao WhatsApp do escritório.</small>
            </form>
          </div>

          <aside className="contact-profile">
            <img src="/images/Eduardo%202.jpg" alt="Eduardo Eulálio, advogado" loading="lazy" />
            <div className="contact-profile-caption">
              <strong>Eduardo Eulálio</strong>
              <span>Advogado · OAB/PE 50.346</span>
            </div>
          </aside>
        </div>

        <p className="contact-location">Atendimento em Paulista/PE e Região Metropolitana do Recife, com possibilidade de atendimento online em todo o Brasil.</p>
      </div>
    </section>
  )
}
