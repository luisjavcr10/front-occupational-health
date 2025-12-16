<template>
  <div>
    <div class="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="page-title">Informes y Analítica</h1>
        <p class="page-description">Generación de reportes y análisis de datos</p>
      </div>
      <div class="flex gap-2">
        <button @click="exportarResumenGeneral('pdf')" class="btn-secondary p-2 rounded">
          <svg class="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          Exportar Resumen PDF
        </button>
      </div>
    </div>

    <!-- Reportes Rápidos -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      <div
        v-for="reporte in reportesRapidos"
        :key="reporte.id"
        class="card p-6 hover:shadow-md transition-shadow"
      >
        <div class="flex items-start gap-4">
          <div :class="reporte.iconBg" class="p-3 rounded-xl">
            <svg class="w-6 h-6" :class="reporte.iconColor" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="reporte.iconPath" />
            </svg>
          </div>
          <div class="flex-1">
            <h3 class="font-semibold text-gray-900">{{ reporte.nombre }}</h3>
            <p class="text-sm text-gray-500 mt-1">{{ reporte.descripcion }}</p>
            <p class="text-xs text-gray-400 mt-2">{{ reporte.registros }} registros</p>
          </div>
        </div>
        <div class="mt-4 flex gap-2">
          <button 
            @click="exportarReporte(reporte.id, 'pdf')" 
            class="btn-secondary text-xs !px-3 !py-1.5"
            :disabled="exportando"
          >
            {{ exportando === reporte.id + '-pdf' ? 'Exportando...' : 'PDF' }}
          </button>
          <button 
            @click="exportarReporte(reporte.id, 'excel')" 
            class="btn-secondary text-xs !px-3 !py-1.5"
            :disabled="exportando"
          >
            {{ exportando === reporte.id + '-excel' ? 'Exportando...' : 'Excel' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Generador de Reportes Personalizado -->
    <div class="card mb-6">
      <div class="card-header">
        <h3 class="font-semibold text-gray-900">Generador de Reportes Personalizado</h3>
      </div>
      <div class="card-body">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="label">Tipo de Reporte</label>
            <select v-model="filtroReporte.tipo" class="input">
              <option value="">Seleccionar...</option>
              <option value="admisiones">Admisiones</option>
              <option value="conceptos">Conceptos de Aptitud</option>
              <option value="facturacion">Facturación</option>
              <option value="laboratorio">Laboratorio</option>
              <option value="pacientes">Pacientes</option>
            </select>
          </div>
          <div>
            <label class="label">Fecha Inicio</label>
            <input v-model="filtroReporte.fechaInicio" type="date" class="input" />
          </div>
          <div>
            <label class="label">Fecha Fin</label>
            <input v-model="filtroReporte.fechaFin" type="date" class="input" />
          </div>
          <div>
            <label class="label">Empresa</label>
            <select v-model="filtroReporte.empresa" class="input">
              <option value="">Todas</option>
              <option v-for="emp in empresasMock" :key="emp.id" :value="emp.id">
                {{ emp.nombre }}
              </option>
            </select>
          </div>
        </div>
        <div class="mt-4 flex gap-3">
          <button 
            @click="generarReportePersonalizado('pdf')" 
            class="btn-primary p-2 rounded"
            :disabled="!filtroReporte.tipo || generandoReporte"
          >
            {{ generandoReporte ? 'Generando...' : 'Generar PDF' }}
          </button>
          <button 
            @click="generarReportePersonalizado('excel')" 
            class="btn-secondary p-2 rounded"
            :disabled="!filtroReporte.tipo || generandoReporte"
          >
            Generar Excel
          </button>
          <button 
            @click="vistaPrevia" 
            class="btn-secondary p-2 rounded"
            :disabled="!filtroReporte.tipo"
          >
            Vista Previa
          </button>
        </div>
      </div>
    </div>

    <!-- Vista Previa del Reporte -->
    <div v-if="mostrarVistaPrevia && datosVistaPrevia.length > 0" class="card mb-6">
      <div class="card-header flex items-center justify-between">
        <h3 class="font-semibold text-gray-900">Vista Previa: {{ tituloVistaPrevia }}</h3>
        <button @click="mostrarVistaPrevia = false" class="text-gray-400 hover:text-gray-600">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <div class="card-body overflow-x-auto">
        <table class="table">
          <thead>
            <tr>
              <th v-for="col in columnasVistaPrevia" :key="col">{{ col }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(fila, idx) in datosVistaPrevia.slice(0, 10)" :key="idx">
              <td v-for="col in columnasVistaPrevia" :key="col">{{ fila[col] }}</td>
            </tr>
          </tbody>
        </table>
        <p v-if="datosVistaPrevia.length > 10" class="text-sm text-gray-500 mt-3">
          Mostrando 10 de {{ datosVistaPrevia.length }} registros...
        </p>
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
                class="w-full bg-primary-500 rounded-t transition-all duration-300 hover:bg-primary-600"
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

    <!-- Modal de Exportación Exitosa -->
    <Teleport to="body">
      <div v-if="mostrarModalExito" class="fixed inset-0 z-50 flex items-center justify-center">
        <div class="fixed inset-0 bg-gray-500 bg-opacity-75" @click="mostrarModalExito = false"></div>
        <div class="relative bg-white rounded-xl shadow-xl p-6 max-w-sm w-full mx-4 animate-fade-in">
          <div class="text-center">
            <div class="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-success-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">¡Exportación Exitosa!</h3>
            <p class="text-gray-500 mb-4">{{ mensajeExito }}</p>
            <button @click="mostrarModalExito = false" class="btn-primary p-2 rounded w-full">
              Aceptar
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
// Estado
const exportando = ref<string | null>(null);
const generandoReporte = ref(false);
const mostrarVistaPrevia = ref(false);
const mostrarModalExito = ref(false);
const mensajeExito = ref('');
const tituloVistaPrevia = ref('');
const columnasVistaPrevia = ref<string[]>([]);
const datosVistaPrevia = ref<any[]>([]);

// Filtros del generador
const filtroReporte = reactive({
  tipo: '',
  fechaInicio: '',
  fechaFin: '',
  empresa: ''
});

// Empresas mock
const empresasMock = [
  { id: 1, nombre: 'Minera ABC S.A.C.' },
  { id: 2, nombre: 'Construcciones XYZ S.A.' },
  { id: 3, nombre: 'Transportes Lima E.I.R.L.' },
  { id: 4, nombre: 'Industrias del Sur S.A.' },
  { id: 5, nombre: 'Energía Solar Perú S.A.C.' }
];

// ==================== DATOS MOCK PARA REPORTES ====================

// Mock: Admisiones detalladas
const admisionesMock = [
  { Codigo: 'ADM-2024-00001', Paciente: 'Juan Pérez García', DNI: '12345678', Empresa: 'Minera ABC S.A.C.', TipoEvaluacion: 'Pre-empleo', Fecha: '2024-12-01', Estado: 'Completado', Total: 280.00 },
  { Codigo: 'ADM-2024-00002', Paciente: 'María López Rodríguez', DNI: '23456789', Empresa: 'Construcciones XYZ S.A.', TipoEvaluacion: 'Periódico', Fecha: '2024-12-02', Estado: 'Completado', Total: 350.00 },
  { Codigo: 'ADM-2024-00003', Paciente: 'Carlos Mendoza Silva', DNI: '34567890', Empresa: 'Minera ABC S.A.C.', TipoEvaluacion: 'Pre-empleo', Fecha: '2024-12-03', Estado: 'En Proceso', Total: 420.00 },
  { Codigo: 'ADM-2024-00004', Paciente: 'Ana Castillo Vera', DNI: '45678901', Empresa: 'Transportes Lima E.I.R.L.', TipoEvaluacion: 'Retiro', Fecha: '2024-12-04', Estado: 'Completado', Total: 180.00 },
  { Codigo: 'ADM-2024-00005', Paciente: 'Roberto Díaz Flores', DNI: '56789012', Empresa: 'Industrias del Sur S.A.', TipoEvaluacion: 'Periódico', Fecha: '2024-12-05', Estado: 'Pendiente', Total: 320.00 },
  { Codigo: 'ADM-2024-00006', Paciente: 'Lucía Fernández Quispe', DNI: '67890123', Empresa: 'Energía Solar Perú S.A.C.', TipoEvaluacion: 'Pre-empleo', Fecha: '2024-12-06', Estado: 'Completado', Total: 450.00 },
  { Codigo: 'ADM-2024-00007', Paciente: 'Pedro Huamán Torres', DNI: '78901234', Empresa: 'Minera ABC S.A.C.', TipoEvaluacion: 'Reubicación', Fecha: '2024-12-07', Estado: 'Completado', Total: 380.00 },
  { Codigo: 'ADM-2024-00008', Paciente: 'Sandra Rojas Luna', DNI: '89012345', Empresa: 'Construcciones XYZ S.A.', TipoEvaluacion: 'Periódico', Fecha: '2024-12-08', Estado: 'En Proceso', Total: 290.00 },
  { Codigo: 'ADM-2024-00009', Paciente: 'Miguel Chávez Paredes', DNI: '90123456', Empresa: 'Transportes Lima E.I.R.L.', TipoEvaluacion: 'Pre-empleo', Fecha: '2024-12-09', Estado: 'Completado', Total: 520.00 },
  { Codigo: 'ADM-2024-00010', Paciente: 'Elena Vargas Castro', DNI: '01234567', Empresa: 'Industrias del Sur S.A.', TipoEvaluacion: 'Periódico', Fecha: '2024-12-10', Estado: 'Pendiente', Total: 310.00 },
  { Codigo: 'ADM-2024-00011', Paciente: 'Jorge Ramírez Soto', DNI: '11223344', Empresa: 'Minera ABC S.A.C.', TipoEvaluacion: 'Pre-empleo', Fecha: '2024-12-11', Estado: 'Completado', Total: 440.00 },
  { Codigo: 'ADM-2024-00012', Paciente: 'Carmen Salazar Medina', DNI: '22334455', Empresa: 'Energía Solar Perú S.A.C.', TipoEvaluacion: 'Periódico', Fecha: '2024-12-12', Estado: 'Completado', Total: 360.00 }
];

// Mock: Conceptos de Aptitud
const conceptosMock = [
  { Codigo: 'APT-2024-00001', Paciente: 'Juan Pérez García', DNI: '12345678', Empresa: 'Minera ABC S.A.C.', Concepto: 'Apto', TipoEvaluacion: 'Pre-empleo', FechaEmision: '2024-12-01', Medico: 'Dr. Carlos Ruiz' },
  { Codigo: 'APT-2024-00002', Paciente: 'María López Rodríguez', DNI: '23456789', Empresa: 'Construcciones XYZ S.A.', Concepto: 'Apto con Restricciones', TipoEvaluacion: 'Periódico', FechaEmision: '2024-12-02', Medico: 'Dra. Ana Martínez' },
  { Codigo: 'APT-2024-00003', Paciente: 'Ana Castillo Vera', DNI: '45678901', Empresa: 'Transportes Lima E.I.R.L.', Concepto: 'Apto', TipoEvaluacion: 'Retiro', FechaEmision: '2024-12-04', Medico: 'Dr. Carlos Ruiz' },
  { Codigo: 'APT-2024-00004', Paciente: 'Lucía Fernández Quispe', DNI: '67890123', Empresa: 'Energía Solar Perú S.A.C.', Concepto: 'Apto', TipoEvaluacion: 'Pre-empleo', FechaEmision: '2024-12-06', Medico: 'Dra. Ana Martínez' },
  { Codigo: 'APT-2024-00005', Paciente: 'Pedro Huamán Torres', DNI: '78901234', Empresa: 'Minera ABC S.A.C.', Concepto: 'No Apto', TipoEvaluacion: 'Reubicación', FechaEmision: '2024-12-07', Medico: 'Dr. Luis Vega' },
  { Codigo: 'APT-2024-00006', Paciente: 'Miguel Chávez Paredes', DNI: '90123456', Empresa: 'Transportes Lima E.I.R.L.', Concepto: 'Apto', TipoEvaluacion: 'Pre-empleo', FechaEmision: '2024-12-09', Medico: 'Dr. Carlos Ruiz' },
  { Codigo: 'APT-2024-00007', Paciente: 'Jorge Ramírez Soto', DNI: '11223344', Empresa: 'Minera ABC S.A.C.', Concepto: 'Apto', TipoEvaluacion: 'Pre-empleo', FechaEmision: '2024-12-11', Medico: 'Dra. Ana Martínez' },
  { Codigo: 'APT-2024-00008', Paciente: 'Carmen Salazar Medina', DNI: '22334455', Empresa: 'Energía Solar Perú S.A.C.', Concepto: 'Apto con Restricciones', TipoEvaluacion: 'Periódico', FechaEmision: '2024-12-12', Medico: 'Dr. Luis Vega' }
];

// Mock: Facturación
const facturacionMock = [
  { NumeroFactura: 'F001-00001', Fecha: '2024-12-01', Cliente: 'Minera ABC S.A.C.', RUC: '20123456789', Subtotal: 237.29, IGV: 42.71, Total: 280.00, Estado: 'Pagado' },
  { NumeroFactura: 'F001-00002', Fecha: '2024-12-02', Cliente: 'Construcciones XYZ S.A.', RUC: '20234567890', Subtotal: 296.61, IGV: 53.39, Total: 350.00, Estado: 'Pagado' },
  { NumeroFactura: 'F001-00003', Fecha: '2024-12-03', Cliente: 'Minera ABC S.A.C.', RUC: '20123456789', Subtotal: 355.93, IGV: 64.07, Total: 420.00, Estado: 'Pendiente' },
  { NumeroFactura: 'F001-00004', Fecha: '2024-12-04', Cliente: 'Transportes Lima E.I.R.L.', RUC: '20345678901', Subtotal: 152.54, IGV: 27.46, Total: 180.00, Estado: 'Pagado' },
  { NumeroFactura: 'F001-00005', Fecha: '2024-12-05', Cliente: 'Industrias del Sur S.A.', RUC: '20456789012', Subtotal: 271.19, IGV: 48.81, Total: 320.00, Estado: 'Pendiente' },
  { NumeroFactura: 'F001-00006', Fecha: '2024-12-06', Cliente: 'Energía Solar Perú S.A.C.', RUC: '20567890123', Subtotal: 381.36, IGV: 68.64, Total: 450.00, Estado: 'Pagado' },
  { NumeroFactura: 'F001-00007', Fecha: '2024-12-07', Cliente: 'Minera ABC S.A.C.', RUC: '20123456789', Subtotal: 322.03, IGV: 57.97, Total: 380.00, Estado: 'Pagado' },
  { NumeroFactura: 'F001-00008', Fecha: '2024-12-08', Cliente: 'Construcciones XYZ S.A.', RUC: '20234567890', Subtotal: 245.76, IGV: 44.24, Total: 290.00, Estado: 'Anulado' }
];

// Mock: Laboratorio
const laboratorioMock = [
  { Codigo: 'LAB-2024-00001', Paciente: 'Juan Pérez García', DNI: '12345678', Examen: 'Hemograma Completo', FechaToma: '2024-12-01', FechaResultado: '2024-12-02', Estado: 'Completado', Resultado: 'Normal' },
  { Codigo: 'LAB-2024-00002', Paciente: 'Juan Pérez García', DNI: '12345678', Examen: 'Glucosa', FechaToma: '2024-12-01', FechaResultado: '2024-12-02', Estado: 'Completado', Resultado: '95 mg/dL' },
  { Codigo: 'LAB-2024-00003', Paciente: 'María López Rodríguez', DNI: '23456789', Examen: 'Perfil Lipídico', FechaToma: '2024-12-02', FechaResultado: '2024-12-03', Estado: 'Completado', Resultado: 'Colesterol elevado' },
  { Codigo: 'LAB-2024-00004', Paciente: 'Carlos Mendoza Silva', DNI: '34567890', Examen: 'Hemograma Completo', FechaToma: '2024-12-03', FechaResultado: '', Estado: 'Pendiente', Resultado: '' },
  { Codigo: 'LAB-2024-00005', Paciente: 'Ana Castillo Vera', DNI: '45678901', Examen: 'Examen de Orina', FechaToma: '2024-12-04', FechaResultado: '2024-12-04', Estado: 'Completado', Resultado: 'Normal' },
  { Codigo: 'LAB-2024-00006', Paciente: 'Roberto Díaz Flores', DNI: '56789012', Examen: 'Glucosa', FechaToma: '2024-12-05', FechaResultado: '', Estado: 'En Proceso', Resultado: '' },
  { Codigo: 'LAB-2024-00007', Paciente: 'Lucía Fernández Quispe', DNI: '67890123', Examen: 'Hemograma Completo', FechaToma: '2024-12-06', FechaResultado: '2024-12-07', Estado: 'Completado', Resultado: 'Normal' },
  { Codigo: 'LAB-2024-00008', Paciente: 'Pedro Huamán Torres', DNI: '78901234', Examen: 'Toxicológico', FechaToma: '2024-12-07', FechaResultado: '2024-12-08', Estado: 'Completado', Resultado: 'Negativo' }
];

// Mock: Pacientes
const pacientesMock = [
  { DNI: '12345678', Nombre: 'Juan', Apellido: 'Pérez García', FechaNacimiento: '1985-03-15', Sexo: 'M', Telefono: '999888777', Email: 'juan.perez@email.com', Empresa: 'Minera ABC S.A.C.', Cargo: 'Operador', TotalAdmisiones: 3 },
  { DNI: '23456789', Nombre: 'María', Apellido: 'López Rodríguez', FechaNacimiento: '1990-07-22', Sexo: 'F', Telefono: '998877666', Email: 'maria.lopez@email.com', Empresa: 'Construcciones XYZ S.A.', Cargo: 'Supervisora', TotalAdmisiones: 2 },
  { DNI: '34567890', Nombre: 'Carlos', Apellido: 'Mendoza Silva', FechaNacimiento: '1988-11-08', Sexo: 'M', Telefono: '997766555', Email: 'carlos.mendoza@email.com', Empresa: 'Minera ABC S.A.C.', Cargo: 'Mecánico', TotalAdmisiones: 1 },
  { DNI: '45678901', Nombre: 'Ana', Apellido: 'Castillo Vera', FechaNacimiento: '1992-05-30', Sexo: 'F', Telefono: '996655444', Email: 'ana.castillo@email.com', Empresa: 'Transportes Lima E.I.R.L.', Cargo: 'Conductora', TotalAdmisiones: 4 },
  { DNI: '56789012', Nombre: 'Roberto', Apellido: 'Díaz Flores', FechaNacimiento: '1980-09-12', Sexo: 'M', Telefono: '995544333', Email: 'roberto.diaz@email.com', Empresa: 'Industrias del Sur S.A.', Cargo: 'Jefe de Planta', TotalAdmisiones: 5 },
  { DNI: '67890123', Nombre: 'Lucía', Apellido: 'Fernández Quispe', FechaNacimiento: '1995-01-25', Sexo: 'F', Telefono: '994433222', Email: 'lucia.fernandez@email.com', Empresa: 'Energía Solar Perú S.A.C.', Cargo: 'Técnica', TotalAdmisiones: 1 }
];

// Reportes rápidos con datos
const reportesRapidos = [
  {
    id: 1,
    nombre: "Admisiones del Mes",
    descripcion: "Listado completo de admisiones del mes actual",
    iconPath: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
    iconBg: "bg-primary-100",
    iconColor: "text-primary-600",
    registros: admisionesMock.length
  },
  {
    id: 2,
    nombre: "Conceptos Emitidos",
    descripcion: "Resumen de conceptos de aptitud emitidos",
    iconPath: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
    iconBg: "bg-success-50",
    iconColor: "text-success-600",
    registros: conceptosMock.length
  },
  {
    id: 3,
    nombre: "Facturación Mensual",
    descripcion: "Detalle de facturación del período",
    iconPath: "M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z",
    iconBg: "bg-warning-50",
    iconColor: "text-warning-600",
    registros: facturacionMock.length
  },
  {
    id: 4,
    nombre: "Resultados Laboratorio",
    descripcion: "Exámenes de laboratorio procesados",
    iconPath: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    registros: laboratorioMock.length
  },
  {
    id: 5,
    nombre: "Registro de Pacientes",
    descripcion: "Maestro de pacientes registrados",
    iconPath: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
    iconBg: "bg-gray-100",
    iconColor: "text-gray-600",
    registros: pacientesMock.length
  },
  {
    id: 6,
    nombre: "Cumplimiento Ley 29783",
    descripcion: "Indicadores de cumplimiento normativo",
    iconPath: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
    iconBg: "bg-red-100",
    iconColor: "text-red-600",
    registros: 190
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
  { tipo: "Apto con Restricciones", cantidad: 24, porcentaje: 13, color: "bg-warning-500" },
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

// ==================== FUNCIONES DE EXPORTACIÓN ====================

const obtenerDatosReporte = (id: number) => {
  switch (id) {
    case 1: return { data: admisionesMock, nombre: 'Admisiones' };
    case 2: return { data: conceptosMock, nombre: 'Conceptos_Aptitud' };
    case 3: return { data: facturacionMock, nombre: 'Facturacion' };
    case 4: return { data: laboratorioMock, nombre: 'Laboratorio' };
    case 5: return { data: pacientesMock, nombre: 'Pacientes' };
    case 6: return { data: distribucionConceptos, nombre: 'Cumplimiento_Ley29783' };
    default: return { data: [], nombre: 'Reporte' };
  }
};

const obtenerDatosPorTipo = (tipo: string) => {
  switch (tipo) {
    case 'admisiones': return { data: admisionesMock, nombre: 'Admisiones', columnas: Object.keys(admisionesMock[0]) };
    case 'conceptos': return { data: conceptosMock, nombre: 'Conceptos_Aptitud', columnas: Object.keys(conceptosMock[0]) };
    case 'facturacion': return { data: facturacionMock, nombre: 'Facturacion', columnas: Object.keys(facturacionMock[0]) };
    case 'laboratorio': return { data: laboratorioMock, nombre: 'Laboratorio', columnas: Object.keys(laboratorioMock[0]) };
    case 'pacientes': return { data: pacientesMock, nombre: 'Pacientes', columnas: Object.keys(pacientesMock[0]) };
    default: return { data: [], nombre: 'Reporte', columnas: [] };
  }
};

// Exportar a CSV (simula Excel)
const exportarAExcel = (data: any[], nombreArchivo: string) => {
  if (data.length === 0) return;
  
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => headers.map(h => `"${row[h] || ''}"`).join(','))
  ].join('\n');
  
  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${nombreArchivo}_${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// Exportar a PDF (genera HTML imprimible)
const exportarAPDF = (data: any[], nombreArchivo: string, titulo: string) => {
  if (data.length === 0) return;
  
  const headers = Object.keys(data[0]);
  
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>${titulo}</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; font-size: 12px; }
        h1 { color: #2563eb; font-size: 18px; margin-bottom: 5px; }
        .fecha { color: #666; font-size: 11px; margin-bottom: 20px; }
        table { width: 100%; border-collapse: collapse; margin-top: 15px; }
        th { background-color: #2563eb; color: white; padding: 8px; text-align: left; font-size: 10px; }
        td { padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-size: 10px; }
        tr:nth-child(even) { background-color: #f8fafc; }
        .footer { margin-top: 30px; font-size: 10px; color: #666; text-align: center; }
        @media print { body { margin: 0; } }
      </style>
    </head>
    <body>
      <h1>SISTEMA DE SALUD LABORAL</h1>
      <h2 style="margin-top: 0;">${titulo}</h2>
      <p class="fecha">Generado: ${new Date().toLocaleString('es-PE')}</p>
      <table>
        <thead>
          <tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${data.map(row => `<tr>${headers.map(h => `<td>${row[h] || '-'}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
      <div class="footer">
        <p>Total de registros: ${data.length}</p>
        <p>Sistema de Salud Laboral - Ley N° 29783</p>
      </div>
    </body>
    </html>
  `;
  
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  }
};

// Handlers
const exportarReporte = async (id: number, formato: 'pdf' | 'excel') => {
  exportando.value = `${id}-${formato}`;
  
  // Simular delay de procesamiento
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const { data, nombre } = obtenerDatosReporte(id);
  
  if (formato === 'pdf') {
    exportarAPDF(data, nombre, reportesRapidos.find(r => r.id === id)?.nombre || 'Reporte');
  } else {
    exportarAExcel(data, nombre);
  }
  
  exportando.value = null;
  mensajeExito.value = `Reporte "${nombre}" exportado como ${formato.toUpperCase()} exitosamente.`;
  mostrarModalExito.value = true;
};

const generarReportePersonalizado = async (formato: 'pdf' | 'excel') => {
  if (!filtroReporte.tipo) return;
  
  generandoReporte.value = true;
  
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const { data, nombre } = obtenerDatosPorTipo(filtroReporte.tipo);
  
  // Filtrar por empresa si está seleccionada
  let datosFiltrados = data;
  if (filtroReporte.empresa) {
    const empresaNombre = empresasMock.find(e => e.id === Number(filtroReporte.empresa))?.nombre;
    datosFiltrados = data.filter((item: any) => 
      item.Empresa === empresaNombre || item.Cliente === empresaNombre
    );
  }
  
  if (formato === 'pdf') {
    exportarAPDF(datosFiltrados, nombre, `Reporte de ${nombre}`);
  } else {
    exportarAExcel(datosFiltrados, nombre);
  }
  
  generandoReporte.value = false;
  mensajeExito.value = `Reporte personalizado generado con ${datosFiltrados.length} registros.`;
  mostrarModalExito.value = true;
};

const vistaPrevia = () => {
  const { data, nombre, columnas } = obtenerDatosPorTipo(filtroReporte.tipo);
  
  // Filtrar por empresa si está seleccionada
  let datosFiltrados = data;
  if (filtroReporte.empresa) {
    const empresaNombre = empresasMock.find(e => e.id === Number(filtroReporte.empresa))?.nombre;
    datosFiltrados = data.filter((item: any) => 
      item.Empresa === empresaNombre || item.Cliente === empresaNombre
    );
  }
  
  tituloVistaPrevia.value = nombre;
  columnasVistaPrevia.value = columnas;
  datosVistaPrevia.value = datosFiltrados;
  mostrarVistaPrevia.value = true;
};

const exportarResumenGeneral = (formato: 'pdf') => {
  const resumenData = [
    { Indicador: 'Total Admisiones del Mes', Valor: '242', Variación: '+12%' },
    { Indicador: 'Conceptos Emitidos', Valor: '198', Variación: '+8%' },
    { Indicador: 'Facturación Total', Valor: 'S/ 34,230', Variación: '+15%' },
    { Indicador: 'Pacientes Atendidos', Valor: '186', Variación: '+10%' },
    { Indicador: 'Exámenes de Laboratorio', Valor: '412', Variación: '+5%' },
    { Indicador: 'Tasa de Aptitud', Valor: '82%', Variación: '+2%' },
  ];
  
  exportarAPDF(resumenData, 'Resumen_General', 'Resumen General de Indicadores');
  mensajeExito.value = 'Resumen General exportado exitosamente.';
  mostrarModalExito.value = true;
};
</script>

