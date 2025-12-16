<template>
  <div>
    <div class="page-header">
      <h1 class="page-title">Configuración</h1>
      <p class="page-description">
        Administración del sistema y configuración general
      </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <!-- Sidebar de navegación -->
      <div class="lg:col-span-1">
        <div class="card p-4">
          <nav class="space-y-1">
            <button
              v-for="item in menuItems"
              :key="item.id"
              @click="activeSection = item.id"
              class="w-full flex items-center gap-3 px-4 py-3 text-sm rounded-lg transition-colors"
              :class="
                activeSection === item.id
                  ? 'bg-primary-50 text-primary-700 font-medium'
                  : 'text-gray-600 hover:bg-gray-50'
              "
            >
              <component :is="item.icon" class="w-5 h-5" />
              {{ item.name }}
            </button>
          </nav>
        </div>
      </div>

      <!-- Contenido principal -->
      <div class="lg:col-span-3">
        <!-- Datos de la Clínica -->
        <div v-if="activeSection === 'clinica'" class="card">
          <div class="card-header">
            <h3 class="font-semibold text-gray-900">Datos de la Clínica</h3>
          </div>
          <div class="card-body space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="label">Nombre de la Clínica</label>
                <input
                  type="text"
                  class="input"
                  value="Clínica de Salud Ocupacional"
                />
              </div>
              <div>
                <label class="label">RUC</label>
                <input type="text" class="input" value="20123456789" />
              </div>
              <div>
                <label class="label">Teléfono</label>
                <input type="tel" class="input" value="(01) 234-5678" />
              </div>
              <div>
                <label class="label">Email</label>
                <input
                  type="email"
                  class="input"
                  value="contacto@clinica.com"
                />
              </div>
              <div class="md:col-span-2">
                <label class="label">Dirección</label>
                <input
                  type="text"
                  class="input"
                  value="Av. Principal 123, Lima"
                />
              </div>
            </div>
          </div>
          <div class="card-footer">
            <button class="btn-primary p-2 rounded">Guardar Cambios</button>
          </div>
        </div>

        <!-- Usuarios -->
        <div v-if="activeSection === 'usuarios'" class="card">
          <div class="card-header flex items-center justify-between">
            <h3 class="font-semibold text-gray-900">Gestión de Usuarios</h3>
            <button class="btn-primary text-sm">+ Nuevo Usuario</button>
          </div>
          <div class="overflow-x-auto">
            <table class="table">
              <thead>
                <tr>
                  <th>Usuario</th>
                  <th>Email</th>
                  <th>Rol</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="usuario in usuarios" :key="usuario.id">
                  <td class="font-medium">{{ usuario.nombre }}</td>
                  <td class="text-gray-500">{{ usuario.email }}</td>
                  <td>{{ usuario.rol }}</td>
                  <td>
                    <span
                      :class="usuario.activo ? 'badge-success' : 'badge-gray'"
                    >
                      {{ usuario.activo ? "Activo" : "Inactivo" }}
                    </span>
                  </td>
                  <td>
                    <button class="text-primary-600 hover:text-primary-800">
                      Editar
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Tipos de Exámenes -->
        <div v-if="activeSection === 'examenes'" class="card">
          <div class="card-header flex items-center justify-between">
            <h3 class="font-semibold text-gray-900">Tipos de Exámenes</h3>
            <button class="btn-primary text-sm">+ Nuevo Examen</button>
          </div>
          <div class="overflow-x-auto">
            <table class="table">
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Nombre</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th>Duración</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="examen in examenes" :key="examen.id">
                  <td class="font-mono text-gray-600">{{ examen.codigo }}</td>
                  <td class="font-medium">{{ examen.nombre }}</td>
                  <td>{{ examen.categoria }}</td>
                  <td>S/ {{ examen.precio.toFixed(2) }}</td>
                  <td>{{ examen.duracion }} min</td>
                  <td>
                    <span
                      :class="examen.activo ? 'badge-success' : 'badge-gray'"
                    >
                      {{ examen.activo ? "Activo" : "Inactivo" }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Plantillas -->
        <div v-if="activeSection === 'plantillas'" class="card">
          <div class="card-header">
            <h3 class="font-semibold text-gray-900">
              Plantillas de Documentos
            </h3>
          </div>
          <div class="card-body">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                v-for="plantilla in plantillas"
                :key="plantilla.id"
                class="p-4 border rounded-lg hover:border-primary-300 transition-colors"
              >
                <div class="flex items-start justify-between">
                  <div>
                    <h4 class="font-medium text-gray-900">
                      {{ plantilla.nombre }}
                    </h4>
                    <p class="text-sm text-gray-500 mt-1">
                      {{ plantilla.descripcion }}
                    </p>
                  </div>
                  <button
                    class="text-primary-600 hover:text-primary-800 text-sm"
                  >
                    Editar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Integraciones -->
        <div v-if="activeSection === 'integraciones'" class="card">
          <div class="card-header">
            <h3 class="font-semibold text-gray-900">Integraciones</h3>
          </div>
          <div class="card-body space-y-4">
            <div
              v-for="integracion in integraciones"
              :key="integracion.id"
              class="flex items-center justify-between p-4 border rounded-lg"
            >
              <div class="flex items-center gap-4">
                <div
                  class="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center"
                >
                  <svg
                    class="w-6 h-6 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 class="font-medium text-gray-900">
                    {{ integracion.nombre }}
                  </h4>
                  <p class="text-sm text-gray-500">
                    {{ integracion.descripcion }}
                  </p>
                </div>
              </div>
              <div class="flex items-center gap-3">
                <span
                  :class="integracion.activo ? 'badge-success' : 'badge-gray'"
                >
                  {{ integracion.activo ? "Conectado" : "Desconectado" }}
                </span>
                <button class="btn-secondary text-sm">Configurar</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const activeSection = ref("clinica");

const menuItems = [
  {
    id: "clinica",
    name: "Datos de la Clínica",
    icon: resolveComponent("IconCog"),
  },
  {
    id: "usuarios",
    name: "Usuarios y Roles",
    icon: resolveComponent("IconUsers"),
  },
  {
    id: "examenes",
    name: "Tipos de Exámenes",
    icon: resolveComponent("IconClipboard"),
  },
  {
    id: "plantillas",
    name: "Plantillas",
    icon: resolveComponent("IconDocument"),
  },
  {
    id: "integraciones",
    name: "Integraciones",
    icon: resolveComponent("IconChart"),
  },
];

const usuarios = ref([
  {
    id: 1,
    nombre: "Administrador Sistema",
    email: "admin@clinica.com",
    rol: "Administrador",
    activo: true,
  },
  {
    id: 2,
    nombre: "Dr. Roberto Sánchez",
    email: "rsanchez@clinica.com",
    rol: "Médico Ocupacional",
    activo: true,
  },
  {
    id: 3,
    nombre: "María Garcia",
    email: "mgarcia@clinica.com",
    rol: "Personal de Admisiones",
    activo: true,
  },
  {
    id: 4,
    nombre: "Luis Torres",
    email: "ltorres@clinica.com",
    rol: "Personal de Laboratorio",
    activo: true,
  },
]);

const examenes = ref([
  {
    id: 1,
    codigo: "EXM-001",
    nombre: "Examen Médico Ocupacional",
    categoria: "General",
    precio: 80,
    duracion: 30,
    activo: true,
  },
  {
    id: 2,
    codigo: "OPT-001",
    nombre: "Optometría",
    categoria: "Optometría",
    precio: 25,
    duracion: 15,
    activo: true,
  },
  {
    id: 3,
    codigo: "AUD-001",
    nombre: "Audiometría",
    categoria: "Audiometría",
    precio: 35,
    duracion: 20,
    activo: true,
  },
]);

const plantillas = ref([
  {
    id: 1,
    nombre: "Concepto de Aptitud",
    descripcion: "Plantilla para informes de aptitud laboral",
  },
  {
    id: 2,
    nombre: "Informe de Laboratorio",
    descripcion: "Plantilla para resultados de laboratorio",
  },
  {
    id: 3,
    nombre: "Historia Clínica",
    descripcion: "Formato de historia clínica ocupacional",
  },
  {
    id: 4,
    nombre: "Factura Electrónica",
    descripcion: "Plantilla de comprobantes de pago",
  },
]);

const integraciones = ref([
  {
    id: 1,
    nombre: "n8n - Automatización",
    descripcion: "Workflows de automatización",
    activo: true,
  },
  {
    id: 2,
    nombre: "SUNAT - Facturación Electrónica",
    descripcion: "Emisión de comprobantes electrónicos",
    activo: false,
  },
  {
    id: 3,
    nombre: "Email SMTP",
    descripcion: "Envío de notificaciones por correo",
    activo: true,
  },
  {
    id: 4,
    nombre: "Lector Biométrico",
    descripcion: "Identificación por huella dactilar",
    activo: false,
  },
]);
</script>
