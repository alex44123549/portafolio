import { useState } from 'react'

// Los proyectos se muestran como un inventario de equipos: una fila por proyecto,
// y al abrirla aparecen sus piezas y lo que hace cada una.
export default function Proyectos({ proyectos }) {
  const [abierto, setAbierto] = useState(proyectos[0]?.id ?? null)

  return (
    <section id="proyectos" className="seccion" aria-labelledby="titulo-proyectos">
      <h2 id="titulo-proyectos" className="titulo-seccion">
        <span>~/</span>proyectos
      </h2>

      <div className="inventario">
        <div className="fila cabecera" aria-hidden="true">
          <span>Proyecto</span>
          <span>Qué hace</span>
          <span>Stack</span>
          <span>Estado</span>
        </div>

        {proyectos.map((p) => {
          const estaAbierto = abierto === p.id
          return (
            <article key={p.id} className={`proyecto${estaAbierto ? ' abierto' : ''}`}>
              <button
                type="button"
                className="fila"
                aria-expanded={estaAbierto}
                aria-controls={`detalle-${p.id}`}
                onClick={() => setAbierto(estaAbierto ? null : p.id)}
              >
                <span className="nombre">
                  <span className="flecha" aria-hidden="true">
                    ›
                  </span>
                  {p.nombre}
                </span>
                <span className="que-hace">{p.queHace}</span>
                <span className="stack">{p.stack.join(' · ')}</span>
                <span className={`estado ${p.estado.tipo}`}>{p.estado.texto}</span>
              </button>

              {estaAbierto && (
                <div id={`detalle-${p.id}`} className="detalle">
                  <div className="piezas">
                    <h3>Piezas</h3>
                    <ol>
                      {p.piezas.map((pieza) => (
                        <li key={pieza.nombre}>
                          <b>{pieza.nombre}</b>
                          <span>{pieza.tecnologia}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="lo-que-hace">
                    <h3>Lo que hace</h3>
                    <ul>
                      {p.detalles.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                    {(p.demo || p.repositorios?.length > 0) && (
                      <div className="enlaces">
                        {p.demo && (
                          <a className="boton" href={p.demo} target="_blank" rel="noopener noreferrer">
                            Abrir demo
                          </a>
                        )}
                        {p.repositorios?.map((r) => (
                          <a key={r.url} className="boton secundario" href={r.url} target="_blank" rel="noopener noreferrer">
                            Código: {r.nombre}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                  {p.capturas && (
                    <div className="capturas">
                      <h3>Capturas (datos de demostración)</h3>
                      <div className="capturas-lista">
                        {p.capturas.map((c) => (
                          <figure key={c.archivo}>
                            <a href={c.archivo} target="_blank" rel="noopener noreferrer">
                              <img src={c.archivo} alt={c.texto} width="2160" height="1350" loading="lazy" />
                            </a>
                            <figcaption>{c.texto}</figcaption>
                          </figure>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
