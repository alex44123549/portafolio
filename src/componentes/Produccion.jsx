// Trabajo real en producción, contado como problema → solución.
export default function Produccion({ casos }) {
  return (
    <section className="seccion" aria-labelledby="titulo-produccion">
      <div className="cab-seccion">
        <h2 id="titulo-produccion" className="titulo-seccion">
          <span>~/</span>en-producción
        </h2>
        <p>Problemas que he resuelto en sistemas que se usan a diario, en mi empleo actual y en los anteriores.</p>
      </div>

      <div className="casos">
        {casos.map((c) => (
          <article key={c.titulo} className="caso">
            <div className="caso-cab">
              <p className="donde">{c.donde}</p>
              <h3>{c.titulo}</h3>
            </div>
            <dl>
              <dt>problema</dt>
              <dd>{c.problema}</dd>
              <dt>solución</dt>
              <dd>{c.solucion}</dd>
            </dl>
            <p className="stack">{c.stack.join(' · ')}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
