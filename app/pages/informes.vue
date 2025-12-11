<template>
  <div>
    <div class="page-header">
      <h1 class="page-title">Informes y Analítica</h1>
      <p class="page-description">Generación de reportes y análisis de datos</p>
    </div>

    <!-- Reportes Rápidos -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      <div
        v-for="reporte in reportesRapidos"
        :key="reporte.id"
        class="card p-6 hover:shadow-md transition-shadow cursor-pointer"
      >
        <div class="flex items-start gap-4">
          <div :class="reporte.iconBg" class="p-3 rounded-xl">
            <component
              :is="reporte.icon"
              class="w-6 h-6"
              :class="reporte.iconColor"
            />
          </div>
          <div class="flex-1">
            <h3 class="font-semibold text-gray-900">{{ reporte.nombre }}</h3>
            <p class="text-sm text-gray-500 mt-1">{{ reporte.descripcion }}</p>
          </div>
        </div>
        <div class="mt-4 flex gap-2">
          <button class="btn-secondary text-xs !px-3 !py-1.5">PDF</button>
          <button class="btn-secondary text-xs !px-3 !py-1.5">Excel</button>
        </div>
      </div>
    </div>

    <!-- Generador de Reportes Personalizado -->
    <div class="card mb-6">
      <div class="card-header">
        <h3 class="font-semibold text-gray-900">Generador de Reportes</h3>
      </div>
      <div class="card-body">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="label">Tipo de Reporte</label>
            <select class="input">
              <option value="">Seleccionar...</option>
              <option value="admisiones">Admisiones</option>
              <option value="conceptos">Conceptos de Aptitud</option>
              <option value="facturacion">Facturación</option>
              <option value="laboratorio">Laboratorio</option>
            </select>
          </div>
          <div>
            <label class="label">Fecha Inicio</label>
            <input type="date" class="input" />
          </div>
          <div>
            <label class="label">Fecha Fin</label>
            <input type="date" class="input" />
          </div>
          <div>
            <label class="label">Empresa</label>
            <select class="input">
              <option value="">Todas</option>
              <option value="1">Minera ABC</option>
              <option value="2">Construcciones XYZ</option>
            </select>
          </div>
        </div>
        <div class="mt-4 flex gap-3">
          <button class="btn-primary">Generar Reporte</button>
          <button class="btn-secondary">Vista Previa</button>
        </div>
      </div>
    </div>

    <!-- Dashboard de Métricas -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Gráfico de Admisiones por Mes -->
      <div class="card">
        <div class="card-header">
          <h3 class="font-semibold text-gray-900">Admisiones por Mes</h3>
        </div>
        <div class="card-body">
          <div class="h-64 flex items-end justify-between gap-2">
            <div
              v-for="mes in datosMensuales"
              :key="mes.nombre"
              class="flex-1 flex flex-col items-center"
            >
              <div
                class="w-full bg-primary-500 rounded-t"
                :style="{ height: mes.porcentaje + '%' }"
              ></div>
              <span class="text-xs text-gray-500 mt-2">{{ mes.nombre }}</span>
              <span class="text-xs font-semibold">{{ mes.valor }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Distribución de Conceptos -->
      <div class="card">
        <div class="card-header">
          <h3 class="font-semibold text-gray-900">Conceptos de Aptitud</h3>
        </div>
        <div class="card-body">
          <div class="space-y-4">
            <div v-for="concepto in distribucionConceptos" :key="concepto.tipo">
              <div class="flex items-center justify-between mb-1">
                <span class="text-sm text-gray-600">{{ concepto.tipo }}</span>
                <span class="text-sm font-semibold"
                  >{{ concepto.cantidad }} ({{ concepto.porcentaje }}%)</span
                >
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  :class="concepto.color"
                  class="h-2.5 rounded-full"
                  :style="{ width: concepto.porcentaje + '%' }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Top Empresas -->
      <div class="card">
        <div class="card-header">
          <h3 class="font-semibold text-gray-900">Top Empresas</h3>
        </div>
        <div class="card-body">
          <div class="space-y-3">
            <div
              v-for="(empresa, index) in topEmpresas"
              :key="empresa.nombre"
              class="flex items-center gap-4"
            >
              <span
                class="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs font-semibold"
              >
                {{ index + 1 }}
              </span>
              <div class="flex-1">
                <p class="text-sm font-medium text-gray-900">
                  {{ empresa.nombre }}
                </p>
              </div>
              <span class="font-semibold text-gray-900">{{
                empresa.admisiones
              }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Ingresos por Tipo de Examen -->
      <div class="card">
        <div class="card-header">
          <h3 class="font-semibold text-gray-900">
            Ingresos por Tipo de Examen
          </h3>
        </div>
        <div class="card-body">
          <div class="space-y-3">
            <div
              v-for="examen in ingresosPorExamen"
              :key="examen.tipo"
              class="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
            >
              <span class="text-sm text-gray-600">{{ examen.tipo }}</span>
              <span class="font-semibold text-gray-900"
                >S/ {{ examen.monto.toLocaleString() }}</span
              >
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const reportesRapidos = [
  {
    id: 1,
    nombre: "Admisiones del Mes",
    descripcion: "Listado completo de admisiones del mes actual",
    icon: resolveComponent("IconUsers"),
    iconBg: "bg-primary-100",
    iconColor: "text-primary-600",
  },
  {
    id: 2,
    nombre: "Conceptos Emitidos",
    descripcion: "Resumen de conceptos de aptitud emitidos",
    icon: resolveComponent("IconDocument"),
    iconBg: "bg-success-50",
    iconColor: "text-success-600",
  },
  {
    id: 3,
    nombre: "Facturación Mensual",
    descripcion: "Detalle de facturación del período",
    icon: resolveComponent("IconCash"),
    iconBg: "bg-warning-50",
    iconColor: "text-warning-600",
  },
  {
    id: 4,
    nombre: "Productividad Médica",
    descripcion: "Atenciones por profesional",
    icon: resolveComponent("IconClipboard"),
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
  },
  {
    id: 5,
    nombre: "Stock de Inventario",
    descripcion: "Estado actual del inventario",
    icon: resolveComponent("IconBox"),
    iconBg: "bg-gray-100",
    iconColor: "text-gray-600",
  },
  {
    id: 6,
    nombre: "Cumplimiento Ley 29783",
    descripcion: "Indicadores de cumplimiento normativo",
    icon: resolveComponent("IconChart"),
    iconBg: "bg-red-100",
    iconColor: "text-red-600",
  },
];

const datosMensuales = [
  { nombre: "Jul", valor: 145, porcentaje: 60 },
  { nombre: "Ago", valor: 168, porcentaje: 70 },
  { nombre: "Sep", valor: 182, porcentaje: 75 },
  { nombre: "Oct", valor: 156, porcentaje: 65 },
  { nombre: "Nov", valor: 198, porcentaje: 82 },
  { nombre: "Dic", valor: 242, porcentaje: 100 },
];

const distribucionConceptos = [
  { tipo: "Apto", cantidad: 156, porcentaje: 82, color: "bg-success-500" },
  {
    tipo: "Apto con Restricciones",
    cantidad: 24,
    porcentaje: 13,
    color: "bg-warning-500",
  },
  { tipo: "No Apto", cantidad: 8, porcentaje: 4, color: "bg-danger-500" },
  { tipo: "Aplazado", cantidad: 2, porcentaje: 1, color: "bg-gray-400" },
];

const topEmpresas = [
  { nombre: "Minera ABC S.A.C.", admisiones: 89 },
  { nombre: "Construcciones XYZ S.A.", admisiones: 67 },
  { nombre: "Transportes Lima E.I.R.L.", admisiones: 45 },
  { nombre: "Industrias del Sur S.A.", admisiones: 38 },
  { nombre: "Energía Solar Perú", admisiones: 31 },
];

const ingresosPorExamen = [
  { tipo: "Examen Médico Ocupacional", monto: 12800 },
  { tipo: "Laboratorio", monto: 8650 },
  { tipo: "Evaluación Psicológica", monto: 5400 },
  { tipo: "Audiometría + Optometría", monto: 4200 },
  { tipo: "Radiografía de Tórax", monto: 3180 },
];
</script>
