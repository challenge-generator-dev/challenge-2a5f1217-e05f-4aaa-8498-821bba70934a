// Puerto de generacion de identidades. Los casos de uso piden un identificador
// nuevo sin conocer si proviene de randomUUID, de una secuencia o de un
// servicio externo, lo que mantiene el nucleo libre de detalles del runtime.
//
// Las implementaciones deben producir valores no vacios y suficientemente
// unicos para que dos creaciones concurrentes no compartan identidad.
export interface IdGenerator {
  generate(): string;
}