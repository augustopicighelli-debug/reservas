import { Resource } from "./types";

export const resources: Resource[] = [
  {
    id: "cami",
    nombre: "Cami",
    rol: "Estilista Senior",
    duracionMin: 45,
    descripcion: "Corte y peinado",
    foto: "/images/cami.jpg",
  },
  {
    id: "sofi",
    nombre: "Sofi",
    rol: "Colorista",
    duracionMin: 90,
    descripcion: "Color, mechas y tratamientos",
    foto: "/images/sofi.jpg",
  },
  {
    id: "manu",
    nombre: "Manu",
    rol: "Barbero",
    duracionMin: 30,
    descripcion: "Corte masculino y barba",
    foto: "/images/manu.jpg",
  },
];

export function getResource(id: string): Resource | null {
  return resources.find((r) => r.id === id) ?? null;
}
