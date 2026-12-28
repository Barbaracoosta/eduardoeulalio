import './Differentials.css'

const items = [
  ['01', 'Atendimento próximo', 'Escuta atenta e comunicação clara em cada etapa do atendimento.'],
  ['02', 'Análise individualizada', 'Compreensão das particularidades antes da definição de caminhos jurídicos.'],
  ['03', 'Atuação técnica', 'Estratégias fundamentadas e condução responsável de cada demanda.'],
  ['04', 'Acompanhamento', 'Informações e orientação ao cliente durante os procedimentos.'],
]

export default function Differentials() {
  return (
    <section className="section differentials-section" id="diferenciais">
      <div className="container differentials-layout">
        <div><span className="section-kicker">Nosso compromisso</span><h2 className="section-title">Uma relação profissional baseada em confiança e transparência.</h2><p className="section-copy">Cada atendimento é conduzido com atenção, comunicação objetiva e compromisso com as necessidades apresentadas pelo cliente.</p></div>
        <div className="differentials-list">
          {items.map(([n, title, desc]) => <div className="differential-item" key={n}><span>{n}</span><div><h3>{title}</h3><p>{desc}</p></div></div>)}
        </div>
      </div>
    </section>
  )
}
