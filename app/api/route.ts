import { NextResponse } from 'next/server';

// Simulación de base de datos
const productosInventario = [
  { id: 1, nombre: "Laptop i7", stock: 10 },
  { id: 2, nombre: "Monitor 24''", stock: 5 }
];

export async function GET() {
  return NextResponse.json({
    success: true,
    data: productosInventario
  });
}