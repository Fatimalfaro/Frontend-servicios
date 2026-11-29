export interface Usuario {
  _id: string;
  nombre: string;
  email: string;
  rol: "admin" | "Cliente"; // Tipamos estrictamente los roles
}