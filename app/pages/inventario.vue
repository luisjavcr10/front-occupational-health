<template>
  <div>
    <div
      class="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
    >
      <div>
        <h1 class="page-title">Inventario y Logística</h1>
        <p class="page-description">Control de insumos médicos y materiales</p>
      </div>
      <button class="btn-primary p-2 rounded">
        <svg
          class="w-5 h-5 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 4v16m8-8H4"
          />
        </svg>
        Nuevo Producto
      </button>
    </div>

    <!-- Alertas de Stock -->
    <div
      v-if="alertasStock.length > 0"
      class="mb-6 p-4 bg-warning-50 border border-warning-200 rounded-lg"
    >
      <div class="flex items-center gap-2 mb-2">
        <svg
          class="w-5 h-5 text-warning-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
        <span class="font-semibold text-warning-800"
          >{{ alertasStock.length }} productos con stock bajo</span
        >
      </div>
      <div class="flex flex-wrap gap-2">
        <span
          v-for="alerta in alertasStock"
          :key="alerta.id"
          class="badge-warning"
        >
          {{ alerta.nombre }} ({{ alerta.stock }} unidades)
        </span>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div class="stat-card">
        <p class="stat-label">Total Productos</p>
        <p class="stat-value">245</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Stock Bajo</p>
        <p class="stat-value text-warning-600">8</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Por Vencer</p>
        <p class="stat-value text-danger-600">12</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Valor Total</p>
        <p class="stat-value">S/ 28,450</p>
      </div>
    </div>

    <!-- Filtros -->
    <div class="card mb-6">
      <div class="card-body">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input type="text" placeholder="Buscar producto..." class="input" />
          <select class="input">
            <option value="">Todas las categorías</option>
            <option value="1">Medicamentos</option>
            <option value="2">Material de Laboratorio</option>
            <option value="3">Material de Oficina</option>
            <option value="4">Equipos Médicos</option>
          </select>
          <select class="input">
            <option value="">Todos los estados</option>
            <option value="normal">Stock Normal</option>
            <option value="bajo">Stock Bajo</option>
            <option value="agotado">Agotado</option>
          </select>
          <button class="btn-secondary">Exportar</button>
        </div>
      </div>
    </div>

    <!-- Tabla de Productos -->
    <div class="card">
      <div class="overflow-x-auto">
        <table class="table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Stock</th>
              <th>Mínimo</th>
              <th>Ubicación</th>
              <th>Vencimiento</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="producto in productos" :key="producto.id">
              <td class="font-mono text-gray-600">{{ producto.codigo }}</td>
              <td class="font-medium">{{ producto.nombre }}</td>
              <td class="text-gray-500">{{ producto.categoria }}</td>
              <td>
                <span
                  :class="getStockClass(producto.stock, producto.stock_minimo)"
                >
                  {{ producto.stock }} {{ producto.unidad }}
                </span>
              </td>
              <td class="text-gray-500">{{ producto.stock_minimo }}</td>
              <td class="text-gray-500">{{ producto.ubicacion }}</td>
              <td
                :class="
                  isProximoVencer(producto.vencimiento)
                    ? 'text-danger-600'
                    : 'text-gray-500'
                "
              >
                {{ producto.vencimiento || "-" }}
              </td>
              <td>
                <div class="flex items-center gap-2">
                  <button
                    class="text-success-600 hover:text-success-800"
                    title="Entrada"
                  >
                    <svg
                      class="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                  </button>
                  <button
                    class="text-danger-600 hover:text-danger-800"
                    title="Salida"
                  >
                    <svg
                      class="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M20 12H4"
                      />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const alertasStock = ref([
  { id: 1, nombre: "Guantes de látex M", stock: 5 },
  { id: 2, nombre: "Tubos de sangre", stock: 8 },
  { id: 3, nombre: "Alcohol 70%", stock: 3 },
]);

const productos = ref([
  {
    id: 1,
    codigo: "MED-001",
    nombre: "Paracetamol 500mg",
    categoria: "Medicamentos",
    stock: 250,
    stock_minimo: 50,
    unidad: "Tab",
    ubicacion: "A-01",
    vencimiento: "15/06/2025",
  },
  {
    id: 2,
    codigo: "LAB-001",
    nombre: "Tubos de sangre EDTA",
    categoria: "Material de Laboratorio",
    stock: 8,
    stock_minimo: 20,
    unidad: "Und",
    ubicacion: "B-02",
    vencimiento: "20/03/2025",
  },
  {
    id: 3,
    codigo: "LAB-002",
    nombre: "Guantes de látex M",
    categoria: "Material de Laboratorio",
    stock: 5,
    stock_minimo: 50,
    unidad: "Caja",
    ubicacion: "B-03",
    vencimiento: null,
  },
  {
    id: 4,
    codigo: "MED-002",
    nombre: "Suero fisiológico 500ml",
    categoria: "Medicamentos",
    stock: 45,
    stock_minimo: 20,
    unidad: "Und",
    ubicacion: "A-02",
    vencimiento: "10/12/2025",
  },
  {
    id: 5,
    codigo: "LAB-003",
    nombre: "Reactivo Glucosa",
    categoria: "Material de Laboratorio",
    stock: 12,
    stock_minimo: 5,
    unidad: "Frasco",
    ubicacion: "C-01",
    vencimiento: "05/02/2025",
  },
]);

const getStockClass = (stock: number, minimo: number) => {
  if (stock === 0) return "text-danger-600 font-bold";
  if (stock <= minimo) return "text-warning-600 font-semibold";
  return "text-success-600";
};

const isProximoVencer = (fecha: string | null) => {
  if (!fecha) return false;
  // Simplificado: en producción, comparar con fecha actual
  return fecha.includes("02/2025") || fecha.includes("03/2025");
};
</script>
