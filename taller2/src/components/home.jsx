
import { Card } from 'primereact/card';
import { Divider } from 'primereact/divider';

function Home() {
  const integrantes = [
    'Integrante: Efraín Muñoz',
  ];

  const descripcionProyecto = (
    <p className="m-0">
      Esta aplicación web fue desarrollada como parte del Taller 2 de React y Consumo de APIs Externas.
      El proyecto utiliza la API pública <strong>Dog CEO</strong> para obtener y visualizar <em>razas</em> e
      <em>imágenes aleatorias</em> de perros, demostrando el uso de <strong>PrimeReact</strong>, <strong>React Router</strong>
      y un <strong>Patrón Provider</strong>.
    </p>
  );

  return (
    <div className="container mt-5">
      <h1 className="text-center">🐾 Explorador Canino USM 🐾</h1>
      <h2 className="text-center mb-5">Integración con Dog CEO API</h2>

      <div className="d-flex justify-content-center">
        <Card title="Descripción del Proyecto" style={{ width: '90%', marginBottom: '2rem' }}>
          {descripcionProyecto}
        </Card>
      </div>
      <div className="d-flex justify-content-center">
        <Card title="Integrantes del Equipo" style={{ width: '90%' }}>
             <div className="mb-1">🐶 {'Efraín Muñoz'} </div>
          
        </Card>
      </div>
    </div>
  );
}

export default Home;
