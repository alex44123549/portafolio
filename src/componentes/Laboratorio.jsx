// Lo que he levantado por mi cuenta para aprender.
export default function Laboratorio({ items }) {
  return (
    <section className="seccion" aria-labelledby="titulo-laboratorio">
      <div className="cab-seccion">
        <h2 id="titulo-laboratorio" className="titulo-seccion">
          <span>~/</span>laboratorio
        </h2>
        <p>Herramientas que levanté en mi equipo para aprender.</p>
      </div>

      <div className="casos">
        {items.map((item) => (
          <article key={item.titulo} className="caso">
            <h3>{item.titulo}</h3>
            <p className="descripcion">{item.descripcion}</p>
            <p className="stack">{item.stack.join(' · ')}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
