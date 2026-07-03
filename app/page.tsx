// app/page.tsx

// 1. Creamos una función normal para traer los datos
async function obtenerProductos() {
  // Como el backend está en el mismo server, le pegamos a la ruta relativa
  const res = await fetch('http://localhost:3000/api', { cache: 'no-store' }); 
  
  if (!res.ok) {
    throw new Error('Error al traer los productos');
  }
  
  return res.json();
}

// 2. El componente principal puede ser asíncrono
export default async function Home() {
  const respuesta = await obtenerProductos();
  const productos = respuesta.data;

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-indigo-600">
        Mi Tienda de Productos
      </h1>
      
      <div className="grid gap-4">
        {productos.map((prod: any) => (
          <div key={prod.id} className="p-4 border rounded-xl shadow-sm bg-zinc-900 border-zinc-800">
            <h2 className="text-xl font-semibold text-white">{prod.nombre}</h2>
            <p className="text-zinc-400">Stock disponible: {prod.stock} unidades</p>
          </div>
        ))}
      </div>
    </main>
  );
}