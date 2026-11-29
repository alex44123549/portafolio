export default function Encabezado({ perfil }) {
  return (
    <header className="encabezado">
      <div className="barra">
        <span className="vivo">en línea</span>
        <span>{perfil.ciudad.toLowerCase()}</span>
        <span>{perfil.stackCorto}</span>
      </div>

      <div>
        <h1>{perfil.nombre}</h1>
        <p className="rol">{perfil.cargo}</p>
      </div>

      <p className="resumen">{perfil.resumen}</p>

      <ol className="proceso" aria-label="Cómo trabajo, del requerimiento a producción">
        {perfil.proceso.map((paso) => (
          <li key={paso}>{paso}</li>
        ))}
      </ol>

      <div className="acciones">
        <a className="boton" href="#proyectos">
          Ver proyectos
        </a>
        {perfil.hojaDeVida && (
          <a className="boton secundario" href={perfil.hojaDeVida} download>
            Descargar hoja de vida
          </a>
        )}
      </div>
    </header>
  )
}
