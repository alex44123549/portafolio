export default function Habilidades({ habilidades }) {
  return (
    <section className="seccion" aria-labelledby="titulo-habilidades">
      <h2 id="titulo-habilidades" className="titulo-seccion">
        <span>~/</span>habilidades
      </h2>
      <div className="habilidades">
        {habilidades.map((h) => (
          <div key={h.grupo} className="grupo">
            <h3>{h.grupo}</h3>
            <ul>
              {h.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
