export default function Pie({ perfil }) {
  return (
    <footer className="pie">
      <div className="contacto">
        <h2 className="titulo-seccion">
          <span>~/</span>contacto
        </h2>
        <p>
          Escríbeme por{' '}
          <a href={perfil.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          . Estoy en {perfil.ciudad}.
        </p>
      </div>
      <p className="firma">
        {perfil.nombre} · {new Date().getFullYear()}
      </p>
    </footer>
  )
}
