<template>
  <div>
    <!-- Loading State -->
    <div v-if="pending" class="flex items-center justify-center py-12">
      <div
        class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"
      ></div>
      <span class="ml-3 text-gray-500">Cargando...</span>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="card p-6 text-center">
      <p class="text-danger-600">Error al cargar el dashboard</p>
      <button @click="refresh" class="btn-secondary mt-4">Reintentar</button>
    </div>

    <template v-else>
      <!-- Page Header -->
      <div class="page-header">
        <h1 class="page-title">Dashboard</h1>
        <p class="page-description">
          Resumen general del sistema de salud laboral
        </p>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div v-for="stat in statsCards" :key="stat.label" class="stat-card">
          <div class="flex items-center justify-between">
            <div>
              <p class="stat-label">{{ stat.label }}</p>
              <p class="stat-value">{{ stat.value }}</p>
            </div>
            <div :class="stat.iconBg" class="p-3 rounded-xl">
              <component
                :is="stat.icon"
                class="w-6 h-6"
                :class="stat.iconColor"
              />
            </div>
          </div>
          <div class="mt-4 flex items-center text-sm">
            <span
              :class="stat.change >= 0 ? 'text-success-600' : 'text-danger-600'"
              class="font-medium"
            >
              {{ stat.change >= 0 ? "+" : "" }}{{ stat.change }}%
            </span>
            <span class="text-gray-500 ml-2">vs. día/mes anterior</span>
          </div>
        </div>
      </div>

      <!-- Main Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Admisiones recientes -->
        <div class="lg:col-span-2 card">
          <div class="card-header flex items-center justify-between">
            <h3 class="font-semibold text-gray-900">Admisiones Recientes</h3>
            <NuxtLink
              to="/admisiones"
              class="text-sm text-primary-600 hover:text-primary-700"
            >
              Ver todas →
            </NuxtLink>
          </div>
          <div class="overflow-x-auto">
            <table class="table">
              <thead>
                <tr>
                  <th>Paciente</th>
                  <th>Empresa</th>
                  <th>Tipo</th>
                  <th>Estado</th>
                  <th>Fecha</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="admision in dashboardData?.admisionesRecientes || []"
                  :key="admision.id"
                >
                  <td>
                    <div class="flex items-center gap-3">
                      <div
                        class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-xs font-medium"
                      >
                        {{ admision.paciente?.charAt(0) || "?" }}
                      </div>
                      <span>{{ admision.paciente }}</span>
                    </div>
                  </td>
                  <td class="text-gray-500">{{ admision.empresa }}</td>
                  <td>{{ admision.tipo }}</td>
                  <td>
                    <span :class="getEstadoBadge(admision.estado)">{{
                      admision.estado
                    }}</span>
                  </td>
                  <td class="text-gray-500">
                    {{ formatDate(admision.fecha) }}
                  </td>
                </tr>
              </tbody>
            </table>
            <div
              v-if="!dashboardData?.admisionesRecientes?.length"
              class="empty-state py-8"
            >
              <p class="text-gray-500">No hay admisiones recientes</p>
            </div>
          </div>
        </div>

        <!-- Próximas citas -->
        <div class="card">
          <div class="card-header">
            <h3 class="font-semibold text-gray-900">Próximas Citas</h3>
          </div>
          <div class="card-body space-y-4">
            <div
              v-for="cita in dashboardData?.proximasCitas || []"
              :key="cita.id"
              class="flex items-start gap-4 p-3 rounded-lg hover:bg-gray-50"
            >
              <div
                class="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-xl flex flex-col items-center justify-center"
              >
                <span class="text-xs text-primary-600 font-medium">{{
                  getMes(cita.fecha)
                }}</span>
                <span class="text-lg font-bold text-primary-700">{{
                  getDia(cita.fecha)
                }}</span>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-gray-900 truncate">
                  {{ cita.paciente }}
                </p>
                <p class="text-xs text-gray-500">{{ cita.examen }}</p>
                <p class="text-xs text-gray-400">{{ cita.hora }}</p>
              </div>
            </div>
            <div
              v-if="!dashboardData?.proximasCitas?.length"
              class="empty-state py-4"
            >
              <p class="text-sm text-gray-500">No hay citas programadas</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Alertas -->
      <div v-if="dashboardData?.alertas?.length" class="mt-6 card">
        <div class="card-header">
          <h3 class="font-semibold text-gray-900">Alertas del Sistema</h3>
        </div>
        <div class="card-body">
          <div class="space-y-3">
            <div
              v-for="alerta in dashboardData.alertas"
              :key="alerta.id"
              class="flex items-center gap-4 p-4 rounded-lg"
              :class="
                alerta.tipo === 'warning' ? 'bg-warning-50' : 'bg-danger-50'
              "
            >
              <div
                :class="
                  alerta.tipo === 'warning' ? 'bg-warning-100' : 'bg-danger-100'
                "
                class="p-2 rounded-lg"
              >
                <svg
                  class="w-5 h-5"
                  :class="
                    alerta.tipo === 'warning'
                      ? 'text-warning-600'
                      : 'text-danger-600'
                  "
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
              </div>
              <div class="flex-1">
                <p
                  class="text-sm font-medium"
                  :class="
                    alerta.tipo === 'warning'
                      ? 'text-warning-800'
                      : 'text-danger-800'
                  "
                >
                  {{ alerta.titulo }}
                </p>
                <p
                  class="text-xs"
                  :class="
                    alerta.tipo === 'warning'
                      ? 'text-warning-600'
                      : 'text-danger-600'
                  "
                >
                  {{ alerta.descripcion }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
// Obtener datos del dashboard desde la API
const { data, pending, error, refresh } = await useFetch(
  "/api/dashboard/stats"
);

// Extraer datos del response
const dashboardData = computed(() => data.value?.data);

// Construir las cards de stats con los datos reales
const statsCards = computed(() => {
  const stats = dashboardData.value?.stats;
  if (!stats) return [];

  return [
    {
      label: "Admisiones Hoy",
      value: stats.admisionesHoy?.toString() || "0",
      change: stats.admisionesChange || 0,
      icon: resolveComponent("IconUsers"),
      iconBg: "bg-primary-100",
      iconColor: "text-primary-600",
    },
    {
      label: "Exámenes Pendientes",
      value: stats.examenesPendientes?.toString() || "0",
      change: 0,
      icon: resolveComponent("IconClipboard"),
      iconBg: "bg-warning-50",
      iconColor: "text-warning-600",
    },
    {
      label: "Conceptos Emitidos",
      value: stats.conceptosEmitidos?.toString() || "0",
      change: stats.conceptosChange || 0,
      icon: resolveComponent("IconDocument"),
      iconBg: "bg-success-50",
      iconColor: "text-success-600",
    },
    {
      label: "Facturación Mes",
      value: `S/ ${(stats.facturacionMes || 0).toLocaleString("es-PE")}`,
      change: 0,
      icon: resolveComponent("IconCash"),
      iconBg: "bg-primary-100",
      iconColor: "text-primary-600",
    },
  ];
});

// Helper para badges de estado
const getEstadoBadge = (estado: string) => {
  const badges: Record<string, string> = {
    Pendiente: "badge-warning",
    "En Proceso": "badge-primary",
    Completado: "badge-success",
    Cancelado: "badge-danger",
  };
  return badges[estado] || "badge-gray";
};

// Helpers para formatear fechas
const formatDate = (fecha: string) => {
  if (!fecha) return "";
  return new Date(fecha).toLocaleDateString("es-PE");
};

const getMes = (fecha: string | Date) => {
  if (!fecha) return "";
  const d = new Date(fecha);
  return d.toLocaleDateString("es-PE", { month: "short" }).toUpperCase();
};

const getDia = (fecha: string | Date) => {
  if (!fecha) return "";
  return new Date(fecha).getDate().toString();
};
</script>
