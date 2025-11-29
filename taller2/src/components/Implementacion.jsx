import { useDog } from '../context/DogProvider';
import { Card } from 'primereact/card';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Carousel } from 'primereact/carousel';
import { Message } from 'primereact/message';

function Implementacion() {
  const { breeds, randomImages, loading, error, reloadRandomImages } = useDog()

  const imageTemplate = (imgUrl) => (
    <div className="p-2 flex justify-content-center">
      <img src={imgUrl} alt="dog" style={{ width: '100%', height: '280px', objectFit: 'cover', borderRadius: '8px' }} />
    </div>
  );

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Implementación: datos de Dog CEO API</h2>

      {error && (
        <div className="mb-3">
          <Message severity="error" text={error} />
        </div>
      )}

      <Card title="Razas disponibles" className="mb-4">
        {loading && breeds.length === 0 ? (
          <div className="flex justify-content-center">
            
          </div>
        ) : (
          <DataTable value={breeds} paginator rows={10}  dataKey="breed">
            <Column field="breed" header="Raza" sortable />
            <Column field="subbreedsCount" header="# Subrazas" sortable />
            <Column
              header="Subrazas"
              body={(row) => row.subbreeds.length ? row.subbreeds.join(', ') : '—'}
            />
          </DataTable>
        )}
      </Card>

      <Card
        title="Imágenes aleatorias"
        subTitle="Pulsa el botón para recargar nuevas imágenes"
        className="mb-4"
      >
        <div className="mb-2">
          <Button
            label="Recargar imágenes"
            icon="pi pi-refresh"
            onClick={() => reloadRandomImages(8)}
            disabled={loading}
          />
        </div>

        {loading && randomImages.length === 0 ? (
          <div className="flex justify-content-center">
          
          </div>
        ) : (
          <Carousel
            value={randomImages}
            numVisible={3}
            numScroll={3}
            itemTemplate={imageTemplate}
            circular
            autoplayInterval={4000}
            responsiveOptions={[
              { breakpoint: '1024px', numVisible: 2, numScroll: 2 },
              { breakpoint: '600px', numVisible: 1, numScroll: 1 },
            ]}
          />
        )}
      </Card>
    </div>
  );
}

export default Implementacion;
