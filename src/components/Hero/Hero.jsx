import './Hero.css'

export default function Hero() {
  return (
    <section className="hero-section" id="inicio">
      <div className="hero-overlay" />
      <div className="container hero-layout">
        <div className="hero-content">
          <span className="hero-kicker">EDUARDO EULÁLIO ADVOCACIA</span>
          <h1>Atuação jurídica estratégica para <em>proteger seus direitos.</em></h1>
          <p>Orientação jurídica individualizada, atuação técnica e compromisso com a condução responsável de cada demanda.</p>
          <div className="hero-actions">
            <a className="button" href="https://wa.me/5581995438654" target="_blank" rel="noreferrer">Falar com o escritório</a>
            <a className="button button--outline" href="#atuacao">Conheça nossa atuação</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-portrait-wrap">
            <img
              className="hero-portrait"
              src="/images/eduardo-fernanda.jpg"
              alt="Eduardo Eulálio Rodrigues Júnior e Fernanda, equipe do escritório"
            />
          </div>
          <div className="hero-visual-caption">ATENDIMENTO INDIVIDUALIZADO. CONDUÇÃO RESPONSÁVEL.</div>
        </div>
      </div>
      <div className="hero-number">OAB/PE 50.346</div>
    </section>
  )
}
