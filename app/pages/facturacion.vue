<template>
  <div>
    <div
      class="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
    >
      <div>
        <h1 class="page-title">Facturación y Tesorería</h1>
        <p class="page-description">Gestión de facturas, boletas y pagos</p>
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
        Nueva Factura
      </button>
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
          <p class="stat-label">Facturado Este Mes</p>
          <p class="stat-value">S/ {{ formatNumber(stats.facturadoMes) }}</p>
        </div>
        <div class="stat-card">
          <p class="stat-label">Por Cobrar</p>
          <p class="stat-value text-warning-600">S/ {{ formatNumber(stats.porCobrar) }}</p>
        </div>
        <div class="stat-card">
          <p class="stat-label">Vencidas</p>
          <p class="stat-value text-danger-600">S/ {{ formatNumber(stats.vencidas) }}</p>
        </div>
        <div class="stat-card">
          <p class="stat-label">Cobrado Hoy</p>
          <p class="stat-value text-success-600">S/ {{ formatNumber(stats.cobradoHoy) }}</p>
        </div>
      </div>

      <!-- Tabs -->
      <div class="border-b border-gray-200 mb-6">
        <nav class="flex -mb-px">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id; filtroTipo = tab.tipo"
            class="py-3 px-6 text-sm font-medium border-b-2 transition-colors"
            :class="
              activeTab === tab.id
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            "
          >
            {{ tab.name }}
          </button>
        </nav>
      </div>

      <!-- Tabla de Facturas -->
      <div class="card">
        <div class="overflow-x-auto">
          <table class="table">
            <thead>
              <tr>
                <th>N° Comprobante</th>
                <th>Tipo</th>
                <th>Cliente</th>
                <th>Emisión</th>
                <th>Vencimiento</th>
                <th>Total</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="factura in facturas" :key="factura.id">
                <td class="font-medium font-mono text-primary-600">
                  {{ factura.numeroFactura }}
                </td>
                <td>{{ factura.tipoComprobante }}</td>
                <td>
                  <div>
                    <p>{{ factura.clienteNombre || factura.empresa?.razonSocial || 'Sin cliente' }}</p>
                    <p class="text-xs text-gray-500">{{ factura.clienteNumeroDocumento || factura.empresa?.ruc }}</p>
                  </div>
                </td>
                <td>{{ formatDate(factura.fechaEmision) }}</td>
                <td
                  :class="
                    factura.estado === 'Vencida'
                      ? 'text-danger-600 font-medium'
                      : ''
                  "
                >
                  {{ formatDate(factura.fechaVencimiento) }}
                </td>
                <td class="font-semibold">S/ {{ Number(factura.total).toFixed(2) }}</td>
                <td>
                  <span :class="getEstadoBadge(factura.estado)">{{
                    factura.estado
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
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    </button>
                    <button
                      v-if="factura.estado === 'Pendiente'"
                      class="text-success-600 hover:text-success-800"
                      title="Registrar pago"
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
                          d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          <!-- Empty State -->
          <div v-if="facturas.length === 0" class="empty-state py-8">
            <p class="text-gray-500">No hay facturas registradas</p>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
const activeTab = ref("facturas");
const filtroTipo = ref("");

const tabs = [
  { id: "facturas", name: "Facturas", tipo: "Factura" },
  { id: "boletas", name: "Boletas", tipo: "Boleta" },
  { id: "todas", name: "Todas", tipo: "" },
];

// Obtener datos desde la API
const { data: response, pending, refresh } = await useFetch('/api/facturas', {
  query: computed(() => ({
    tipo: filtroTipo.value
  }))
})

// Extraer datos del response
const facturas = computed(() => response.value?.data || [])
const stats = computed(() => response.value?.stats || {
  facturadoMes: 0,
  porCobrar: 0,
  vencidas: 0,
  cobradoHoy: 0
})

// Helpers
const formatNumber = (num: number) => {
  return num.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

const formatDate = (fecha: string | Date) => {
  if (!fecha) return ''
  return new Date(fecha).toLocaleDateString('es-PE')
}

const getEstadoBadge = (estado: string) => {
  const badges: Record<string, string> = {
    Pendiente: "badge-warning",
    Pagada: "badge-success",
    Parcial: "badge-primary",
    Vencida: "badge-danger",
    Anulada: "badge-gray",
  };
  return badges[estado] || "badge-gray";
};

// Watch filtroTipo para refrescar datos
watch(filtroTipo, () => {
  refresh()
})
</script>

