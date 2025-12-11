<template>
  <div>
    <div
      class="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
    >
      <div>
        <h1 class="page-title">Laboratorio Clínico</h1>
        <p class="page-description">
          Gestión de muestras y resultados de laboratorio
        </p>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="pending" class="flex items-center justify-center py-12">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      <span class="ml-3 text-gray-500">Cargando...</span>
    </div>

    <template v-else>
      <!-- Stats -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div class="stat-card">
          <p class="stat-label">Muestras Pendientes</p>
          <p class="stat-value text-warning-600">{{ stats.pendientes }}</p>
        </div>
        <div class="stat-card">
          <p class="stat-label">En Proceso</p>
          <p class="stat-value text-primary-600">{{ stats.enProceso }}</p>
        </div>
        <div class="stat-card">
          <p class="stat-label">Completadas Hoy</p>
          <p class="stat-value text-success-600">{{ stats.completadasHoy }}</p>
        </div>
        <div class="stat-card">
          <p class="stat-label">Pendientes Validar</p>
          <p class="stat-value text-danger-600">{{ stats.sinValidar }}</p>
        </div>
      </div>

      <!-- Lista de Muestras -->
      <div class="card">
        <div class="card-header flex items-center justify-between">
          <h3 class="font-semibold text-gray-900">Cola de Muestras</h3>
          <div class="flex gap-2">
            <select v-model="filtroEstado" class="input w-40" @change="refresh">
              <option value="">Todos los estados</option>
              <option value="Recibida">Recibida</option>
              <option value="En Proceso">En Proceso</option>
              <option value="Completada">Completada</option>
            </select>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="table">
            <thead>
              <tr>
                <th>Código Muestra</th>
                <th>Paciente</th>
                <th>Tipo</th>
                <th>Análisis</th>
                <th>Recepción</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="muestra in muestras" :key="muestra.id">
                <td class="font-medium font-mono">{{ muestra.codigo }}</td>
                <td>{{ muestra.paciente }}</td>
                <td>{{ muestra.tipo_muestra }}</td>
                <td>{{ muestra.analisis }}</td>
                <td class="text-gray-500">{{ muestra.fecha_recepcion }}</td>
                <td>
                  <span :class="getEstadoBadge(muestra.estado)">{{
                    muestra.estado
                  }}</span>
                </td>
                <td>
                  <div class="flex items-center gap-2">
                    <button class="btn-ghost text-primary-600 !p-1">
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
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                      </svg>
                    </button>
                    <button
                      v-if="muestra.estado === 'Completada'"
                      class="btn-ghost text-success-600 !p-1"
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
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          <!-- Empty State -->
          <div v-if="muestras.length === 0" class="empty-state py-8">
            <p class="text-gray-500">No hay muestras registradas</p>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
const filtroEstado = ref('')

// Obtener datos desde la API
const { data: response, pending, refresh } = await useFetch('/api/laboratorio', {
  query: computed(() => ({
    estado: filtroEstado.value
  }))
})

// Extraer datos del response
const muestras = computed(() => response.value?.data || [])
const stats = computed(() => response.value?.stats || {
  pendientes: 0,
  enProceso: 0,
  completadasHoy: 0,
  sinValidar: 0
})

const getEstadoBadge = (estado: string) => {
  const badges: Record<string, string> = {
    Recibida: "badge-warning",
    "En Proceso": "badge-primary",
    Completada: "badge-success",
    Rechazada: "badge-danger",
  };
  return badges[estado] || "badge-gray";
};
</script>

