import Encabezado from './componentes/Encabezado.jsx'
import Proyectos from './componentes/Proyectos.jsx'
import Produccion from './componentes/Produccion.jsx'
import Laboratorio from './componentes/Laboratorio.jsx'
import Habilidades from './componentes/Habilidades.jsx'
import Pie from './componentes/Pie.jsx'
import { perfil, proyectos, produccion, laboratorio, habilidades } from './datos.js'

export default function App() {
  return (
    <div className="pagina">
      <Encabezado perfil={perfil} />
      <main className="contenido">
        <Proyectos proyectos={proyectos} />
        <Produccion casos={produccion} />
        <Laboratorio items={laboratorio} />
        <Habilidades habilidades={habilidades} />
      </main>
      <Pie perfil={perfil} />
    </div>
  )
}
