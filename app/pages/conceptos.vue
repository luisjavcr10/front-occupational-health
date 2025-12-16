<template>
  <div>
    <div
      class="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
    >
      <div>
        <h1 class="page-title">Conceptos de Aptitud</h1>
        <p class="page-description">
          Generación y gestión de informes de aptitud laboral
        </p>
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
        Nuevo Concepto
      </button>
    </div>

    <!-- Filtros -->
    <div class="card mb-6">
      <div class="card-body">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Buscar por paciente o código..."
            class="input"
          />
          <select class="input">
            <option value="">Todos los conceptos</option>
            <option value="Apto">Apto</option>
            <option value="No Apto">No Apto</option>
            <option value="Apto con Restricciones">
              Apto con Restricciones
            </option>
          </select>
          <select class="input">
            <option value="">Todos los estados</option>
            <option value="Borrador">Borrador</option>
            <option value="Emitido">Emitido</option>
            <option value="Anulado">Anulado</option>
          </select>
          <input type="date" class="input" />
        </div>
      </div>
    </div>

    <!-- Tabla de Conceptos -->
    <div class="card">
      <div class="overflow-x-auto">
        <table class="table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Paciente</th>
              <th>Empresa</th>
              <th>Tipo</th>
              <th>Concepto</th>
              <th>Emisión</th>
              <th>Vencimiento</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="concepto in conceptos" :key="concepto.id">
              <td class="font-medium text-primary-600">
                {{ concepto.codigo }}
              </td>
              <td>{{ concepto.paciente }}</td>
              <td class="text-gray-500">{{ concepto.empresa }}</td>
              <td>{{ concepto.tipo }}</td>
              <td>
                <span :class="getConceptoBadge(concepto.concepto)">{{
                  concepto.concepto
                }}</span>
              </td>
              <td>{{ concepto.fecha_emision }}</td>
              <td
                :class="
                  isProximoVencer(concepto.fecha_vencimiento)
                    ? 'text-danger-600 font-medium'
                    : 'text-gray-500'
                "
              >
                {{ concepto.fecha_vencimiento }}
              </td>
              <td>
                <span :class="getEstadoBadge(concepto.estado)">{{
                  concepto.estado
                }}</span>
              </td>
              <td>
                <div class="flex items-center gap-2">
                  <button
                    class="text-primary-600 hover:text-primary-800"
                    title="Ver PDF"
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
                        d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                      />
                    </svg>
                  </button>
                  <button
                    class="text-gray-600 hover:text-gray-800"
                    title="Enviar por email"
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
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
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
const conceptos = ref([
  {
    id: 1,
    codigo: "APT-2024-00089",
    paciente: "Juan Pérez García",
    empresa: "Minera ABC",
    tipo: "Pre-empleo",
    concepto: "Apto",
    fecha_emision: "10/12/2024",
    fecha_vencimiento: "10/12/2025",
    estado: "Emitido",
  },
  {
    id: 2,
    codigo: "APT-2024-00088",
    paciente: "María López Ruiz",
    empresa: "Construcciones XYZ",
    tipo: "Periódico",
    concepto: "Apto con Restricciones",
    fecha_emision: "09/12/2024",
    fecha_vencimiento: "09/12/2025",
    estado: "Emitido",
  },
  {
    id: 3,
    codigo: "APT-2024-00087",
    paciente: "Carlos Rodríguez",
    empresa: "Transportes Lima",
    tipo: "Pre-empleo",
    concepto: "No Apto",
    fecha_emision: "08/12/2024",
    fecha_vencimiento: "-",
    estado: "Emitido",
  },
  {
    id: 4,
    codigo: "APT-2024-00086",
    paciente: "Ana Martínez",
    empresa: "Industrias del Sur",
    tipo: "Retiro",
    concepto: "Apto",
    fecha_emision: "07/12/2024",
    fecha_vencimiento: "-",
    estado: "Borrador",
  },
]);

const getConceptoBadge = (concepto: string) => {
  const badges: Record<string, string> = {
    Apto: "badge-success",
    "No Apto": "badge-danger",
    "Apto con Restricciones": "badge-warning",
    Aplazado: "badge-gray",
  };
  return badges[concepto] || "badge-gray";
};

const getEstadoBadge = (estado: string) => {
  const badges: Record<string, string> = {
    Borrador: "badge-gray",
    Emitido: "badge-success",
    Anulado: "badge-danger",
  };
  return badges[estado] || "badge-gray";
};

const isProximoVencer = (fecha: string) => {
  if (fecha === "-") return false;
  // Simplificado: en producción, comparar fechas reales
  return false;
};
</script>
