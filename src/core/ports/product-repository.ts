import type { Product } from "../models/product";

// Puerto de persistencia del catalogo. El nucleo solo conoce este contrato:
// no sabe si los productos viven en memoria, en un archivo o en una base de
// datos, y por eso puede probarse sin levantar infraestructura real.
//
// El contrato trabaja siempre con copias del producto. Un adaptador no debe
// exponer su estructura interna ni entregar referencias mutables que permitan
// alterar el almacen sin pasar por los casos de uso.
export interface ProductRepository {
  // Devuelve todos los productos en el orden estable que defina el adaptador.
  list(): Promise<Product[]>;

  // Devuelve null cuando el identificador no corresponde a ningun producto.
  findById(id: string): Promise<Product | null>;

  // Persiste un producto nuevo y devuelve la instancia efectivamente guardada.
  save(product: Product): Promise<Product>;

  // Reemplaza un producto existente. Devuelve null si el id ya no existe para
  // que el caso de uso pueda traducirlo a un error de negocio sin filtrar
  // detalles del mecanismo de almacenamiento.
  update(product: Product): Promise<Product | null>;

  // Elimina por identidad. La operacion es idempotente desde el punto de vista
  // del adaptador: si el producto no existe, no lanza un error tecnico.
  deleteById(id: string): Promise<void>;
}