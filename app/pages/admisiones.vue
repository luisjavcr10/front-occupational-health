<template>
  <div>
    <!-- Page Header -->
    <div
      class="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
    >
      <div>
        <h1 class="page-title">Admisiones y Gestión de Turnos</h1>
        <p class="page-description">
          Registro de pacientes, programación de citas y gestión de admisiones
        </p>
      </div>
      <button @click="abrirModalNuevaAdmision" class="btn-primary p-2 rounded">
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
        Nueva Admisión
      </button>
    </div>

    <!-- Búsqueda y Filtros -->
    <div class="card mb-6">
      <div class="card-body">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div class="md:col-span-2">
            <label class="label">Buscar paciente</label>
            <div class="relative">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="DNI, nombre o código de admisión..."
                class="input pl-10"
                @keyup.enter="buscar"
              />
              <svg
                class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
          <div>
            <label class="label">Estado</label>
            <select v-model="filtroEstado" class="input" @change="buscar">
              <option value="">Todos</option>
              <option value="Pendiente">Pendiente</option>
              <option value="En Proceso">En Proceso</option>
              <option value="Completado">Completado</option>
              <option value="Cancelado">Cancelado</option>
            </select>
          </div>
          <div>
            <label class="label">Fecha</label>
            <input
              v-model="filtroFecha"
              type="date"
              class="input"
              @change="buscar"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="pendingAdmisiones" class="card p-8 text-center">
      <div
        class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"
      ></div>
      <p class="mt-3 text-gray-500">Cargando admisiones...</p>
    </div>

    <!-- Tabla de Admisiones -->
    <div v-else class="card">
      <div class="overflow-x-auto">
        <table class="table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Paciente</th>
              <th>DNI</th>
              <th>Empresa</th>
              <th>Tipo</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Total</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="admision in admisiones" :key="admision.id">
              <td class="font-medium text-primary-600">
                {{ admision.codigo }}
              </td>
              <td>
                <div class="flex items-center gap-3">
                  <div
                    class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-xs font-medium"
                  >
                    {{ admision.paciente?.nombre?.charAt(0) || "?"
                    }}{{ admision.paciente?.apellido?.charAt(0) || "" }}
                  </div>
                  <div>
                    <p class="font-medium">
                      {{ admision.paciente?.nombre }}
                      {{ admision.paciente?.apellido }}
                    </p>
                    <p class="text-xs text-gray-500">
                      {{ admision.paciente?.email }}
                    </p>
                  </div>
                </div>
              </td>
              <td>{{ admision.paciente?.dni }}</td>
              <td>{{ admision.empresa?.razonSocial || "Particular" }}</td>
              <td>{{ admision.tipoEvaluacion }}</td>
              <td>{{ formatDate(admision.fechaAdmision) }}</td>
              <td>
                <span :class="getEstadoBadge(admision.estado)">{{
                  admision.estado
                }}</span>
              </td>
              <td class="font-medium">
                S/ {{ Number(admision.total || 0).toFixed(2) }}
              </td>
              <td>
                <div class="flex items-center gap-2">
                  <button
                    @click="verAdmision(admision)"
                    class="text-primary-600 hover:text-primary-800"
                    title="Ver detalles"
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
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty state -->
      <div v-if="admisiones?.length === 0" class="empty-state">
        <svg
          class="empty-state-icon"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
        <h3 class="empty-state-title">No hay admisiones</h3>
        <p class="empty-state-description">
          Comienza registrando una nueva admisión
        </p>
      </div>
    </div>

    <!-- Modal Nueva Admisión -->
    <Teleport to="body">
      <div v-if="showNuevaAdmision" class="fixed inset-0 z-50 overflow-y-auto">
        <div
          class="flex items-center justify-center min-h-screen px-4 pt-4 pb-20"
        >
          <div
            class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
            @click="showNuevaAdmision = false"
          ></div>

          <div
            class="relative bg-white rounded-xl shadow-xl max-w-4xl w-full animate-fade-in"
          >
            <!-- Header -->
            <div
              class="px-6 py-4 border-b border-gray-200 flex items-center justify-between"
            >
              <h3 class="text-lg font-semibold text-gray-900">
                Nueva Admisión
              </h3>
              <button
                @click="showNuevaAdmision = false"
                class="text-gray-400 hover:text-gray-600"
              >
                <svg
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <!-- Body -->
            <div class="px-6 py-4 max-h-[70vh] overflow-y-auto">
              <!-- Mensaje de error -->
              <div
                v-if="errorMessage"
                class="mb-4 p-4 bg-danger-50 border border-danger-200 rounded-lg"
              >
                <p class="text-danger-600 text-sm">{{ errorMessage }}</p>
              </div>

              <!-- Paso 1: Buscar/Registrar Paciente -->
              <div class="mb-6">
                <h4 class="section-title">1. Datos del Paciente</h4>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label class="label"
                      >DNI <span class="text-danger-500">*</span></label
                    >
                    <div class="flex gap-2">
                      <input
                        v-model="formAdmision.paciente.dni"
                        type="text"
                        maxlength="8"
                        class="input flex-1"
                        placeholder="12345678"
                      />
                      <button
                        @click="buscarPacientePorDni"
                        class="btn-secondary"
                        :disabled="buscandoPaciente"
                      >
                        {{ buscandoPaciente ? "..." : "Buscar" }}
                      </button>
                    </div>
                    <p
                      v-if="pacienteEncontrado"
                      class="text-success-600 text-xs mt-1"
                    >
                      ✓ Paciente encontrado
                    </p>
                  </div>
                  <div>
                    <label class="label"
                      >Nombre <span class="text-danger-500">*</span></label
                    >
                    <input
                      v-model="formAdmision.paciente.nombre"
                      type="text"
                      class="input"
                      :disabled="pacienteEncontrado"
                    />
                  </div>
                  <div>
                    <label class="label"
                      >Apellido <span class="text-danger-500">*</span></label
                    >
                    <input
                      v-model="formAdmision.paciente.apellido"
                      type="text"
                      class="input"
                      :disabled="pacienteEncontrado"
                    />
                  </div>
                  <div>
                    <label class="label"
                      >Fecha de Nacimiento
                      <span class="text-danger-500">*</span></label
                    >
                    <input
                      v-model="formAdmision.paciente.fecha_nacimiento"
                      type="date"
                      class="input"
                      :disabled="pacienteEncontrado"
                    />
                  </div>
                  <div>
                    <label class="label"
                      >Sexo <span class="text-danger-500">*</span></label
                    >
                    <select
                      v-model="formAdmision.paciente.sexo"
                      class="input"
                      :disabled="pacienteEncontrado"
                    >
                      <option value="">Seleccionar</option>
                      <option value="M">Masculino</option>
                      <option value="F">Femenino</option>
                    </select>
                  </div>
                  <div>
                    <label class="label">Teléfono</label>
                    <input
                      v-model="formAdmision.paciente.telefono"
                      type="tel"
                      class="input"
                    />
                  </div>
                  <div>
                    <label class="label">Email</label>
                    <input
                      v-model="formAdmision.paciente.email"
                      type="email"
                      class="input"
                    />
                  </div>
                  <div class="md:col-span-2">
                    <label class="label">Dirección</label>
                    <input
                      v-model="formAdmision.paciente.direccion"
                      type="text"
                      class="input"
                    />
                  </div>
                </div>
              </div>

              <!-- Paso 2: Empresa -->
              <div class="mb-6">
                <h4 class="section-title">2. Datos de la Empresa</h4>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label class="label">Empresa</label>
                    <select v-model="formAdmision.empresa_id" class="input">
                      <option value="">Particular</option>
                      <option
                        v-for="emp in empresasData"
                        :key="emp.id"
                        :value="emp.id"
                      >
                        {{ emp.razonSocial }}
                      </option>
                    </select>
                  </div>
                  <div>
                    <label class="label">Cargo</label>
                    <input
                      v-model="formAdmision.paciente.cargo"
                      type="text"
                      class="input"
                      placeholder="Ej: Operador"
                    />
                  </div>
                  <div>
                    <label class="label">Área</label>
                    <input
                      v-model="formAdmision.paciente.area"
                      type="text"
                      class="input"
                      placeholder="Ej: Producción"
                    />
                  </div>
                </div>
              </div>

              <!-- Paso 3: Detalle de Admisión -->
              <div class="mb-6">
                <h4 class="section-title">3. Detalle de la Admisión</h4>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label class="label"
                      >Tipo de Evaluación
                      <span class="text-danger-500">*</span></label
                    >
                    <select
                      v-model="formAdmision.tipo_evaluacion"
                      class="input"
                    >
                      <option value="">Seleccionar</option>
                      <option value="Pre-empleo">Pre-empleo</option>
                      <option value="Periódico">Periódico</option>
                      <option value="Retiro">Retiro</option>
                      <option value="Reubicación">Reubicación</option>
                    </select>
                  </div>
                  <div>
                    <label class="label"
                      >Fecha de Admisión
                      <span class="text-danger-500">*</span></label
                    >
                    <input
                      v-model="formAdmision.fecha_admision"
                      type="date"
                      class="input"
                    />
                  </div>
                  <div>
                    <label class="label">Hora</label>
                    <input
                      v-model="formAdmision.hora_admision"
                      type="time"
                      class="input"
                    />
                  </div>
                  <div class="md:col-span-3">
                    <label class="label">Motivo</label>
                    <textarea
                      v-model="formAdmision.motivo"
                      rows="2"
                      class="input"
                    ></textarea>
                  </div>
                </div>
              </div>

              <!-- Paso 4: Exámenes -->
              <div class="mb-6">
                <h4 class="section-title">4. Exámenes a Realizar</h4>
                <div v-if="pendingTiposExamen" class="text-center py-4">
                  <p class="text-gray-500">Cargando tipos de examen...</p>
                </div>
                <div
                  v-else
                  class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3"
                >
                  <label
                    v-for="examen in tiposExamenData"
                    :key="examen.id"
                    class="flex items-start gap-3 p-3 border rounded-lg cursor-pointer transition-colors"
                    :class="
                      formAdmision.examenes.includes(examen.id)
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    "
                  >
                    <input
                      type="checkbox"
                      :value="examen.id"
                      v-model="formAdmision.examenes"
                      class="mt-1 h-4 w-4 text-primary-600 border-gray-300 rounded"
                    />
                    <div class="flex-1">
                      <p class="text-sm font-medium text-gray-900">
                        {{ examen.nombre }}
                      </p>
                      <p class="text-xs text-gray-500">
                        {{ examen.categoria }}
                      </p>
                      <p class="text-sm font-semibold text-primary-600 mt-1">
                        S/ {{ Number(examen.precio || 0).toFixed(2) }}
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              <!-- Resumen -->
              <div class="bg-gray-50 rounded-lg p-4">
                <div class="flex items-center justify-between">
                  <div>
                    <p class="text-sm text-gray-600">
                      Exámenes seleccionados: {{ formAdmision.examenes.length }}
                    </p>
                  </div>
                  <div class="text-right">
                    <p class="text-sm text-gray-600">
                      Subtotal: S/ {{ calcularSubtotal.toFixed(2) }}
                    </p>
                    <p class="text-sm text-gray-600">
                      IGV (18%): S/ {{ calcularIGV.toFixed(2) }}
                    </p>
                    <p class="text-lg font-bold text-gray-900">
                      Total: S/ {{ calcularTotal.toFixed(2) }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Footer -->
            <div
              class="px-6 py-4 border-t border-gray-200 flex justify-end gap-3"
            >
              <button @click="showNuevaAdmision = false" class="btn-secondary">
                Cancelar
              </button>
              <button
                @click="guardarAdmision"
                class="btn-primary"
                :disabled="!formValido || guardandoAdmision"
              >
                {{ guardandoAdmision ? "Guardando..." : "Registrar Admisión" }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
// Estado del modal
const showNuevaAdmision = ref(false);
const guardandoAdmision = ref(false);
const buscandoPaciente = ref(false);
const pacienteEncontrado = ref(false);
const errorMessage = ref("");

// Filtros
const searchQuery = ref("");
const filtroEstado = ref("");
const filtroFecha = ref("");

// Cargar datos desde las APIs
const {
  data: admisionesResponse,
  pending: pendingAdmisiones,
  refresh: refreshAdmisiones,
} = await useFetch("/api/admisiones", {
  query: computed(() => ({
    search: searchQuery.value,
    estado: filtroEstado.value,
    fecha: filtroFecha.value,
  })),
});

const { data: empresasResponse } = await useFetch("/api/empresas");
const { data: tiposExamenResponse, pending: pendingTiposExamen } =
  await useFetch("/api/tipos-examen");

// Extraer datos de los responses
const admisiones = computed(() => admisionesResponse.value?.data || []);
const empresasData = computed(() => empresasResponse.value?.data || []);
const tiposExamenData = computed(() => tiposExamenResponse.value?.data || []);

// Formulario de nueva admisión
const formAdmision = reactive({
  paciente: {
    dni: "",
    nombre: "",
    apellido: "",
    fecha_nacimiento: "",
    sexo: "",
    telefono: "",
    email: "",
    direccion: "",
    cargo: "",
    area: "",
  },
  empresa_id: "",
  tipo_evaluacion: "",
  fecha_admision: new Date().toISOString().split("T")[0],
  hora_admision: "",
  motivo: "",
  examenes: [] as number[],
});

// Computed
const calcularSubtotal = computed(() => {
  return formAdmision.examenes.reduce((total, examenId) => {
    const examen = tiposExamenData.value.find((e: any) => e.id === examenId);
    return total + Number(examen?.precio || 0);
  }, 0);
});

const calcularIGV = computed(() => calcularSubtotal.value * 0.18);
const calcularTotal = computed(
  () => calcularSubtotal.value + calcularIGV.value
);

const formValido = computed(() => {
  return (
    formAdmision.paciente.dni.length === 8 &&
    formAdmision.paciente.nombre &&
    formAdmision.paciente.apellido &&
    formAdmision.paciente.fecha_nacimiento &&
    formAdmision.paciente.sexo &&
    formAdmision.tipo_evaluacion &&
    formAdmision.fecha_admision &&
    formAdmision.examenes.length > 0
  );
});

// Métodos
const buscar = () => {
  refreshAdmisiones();
};

const formatDate = (fecha: string | Date) => {
  if (!fecha) return "";
  return new Date(fecha).toLocaleDateString("es-PE");
};

const getEstadoBadge = (estado: string) => {
  const badges: Record<string, string> = {
    Pendiente: "badge-warning",
    "En Proceso": "badge-primary",
    Completado: "badge-success",
    Cancelado: "badge-danger",
  };
  return badges[estado] || "badge-gray";
};

const abrirModalNuevaAdmision = () => {
  // Reset form
  formAdmision.paciente = {
    dni: "",
    nombre: "",
    apellido: "",
    fecha_nacimiento: "",
    sexo: "",
    telefono: "",
    email: "",
    direccion: "",
    cargo: "",
    area: "",
  };
  formAdmision.empresa_id = "";
  formAdmision.tipo_evaluacion = "";
  formAdmision.fecha_admision = new Date().toISOString().split("T")[0];
  formAdmision.hora_admision = "";
  formAdmision.motivo = "";
  formAdmision.examenes = [];
  pacienteEncontrado.value = false;
  errorMessage.value = "";
  showNuevaAdmision.value = true;
};

const buscarPacientePorDni = async () => {
  if (formAdmision.paciente.dni.length !== 8) {
    errorMessage.value = "El DNI debe tener 8 dígitos";
    return;
  }

  buscandoPaciente.value = true;
  errorMessage.value = "";

  try {
    const response = await $fetch(
      `/api/pacientes/${formAdmision.paciente.dni}`
    );

    if (response.exists && response.data) {
      // Paciente encontrado, llenar formulario
      const paciente = response.data;
      formAdmision.paciente.nombre = paciente.nombre;
      formAdmision.paciente.apellido = paciente.apellido;
      formAdmision.paciente.fecha_nacimiento =
        paciente.fechaNacimiento?.split("T")[0] || "";
      formAdmision.paciente.sexo = paciente.sexo;
      formAdmision.paciente.telefono = paciente.telefono || "";
      formAdmision.paciente.email = paciente.email || "";
      formAdmision.paciente.direccion = paciente.direccion || "";
      formAdmision.paciente.cargo = paciente.cargo || "";
      formAdmision.paciente.area = paciente.area || "";
      if (paciente.empresaId) {
        formAdmision.empresa_id = paciente.empresaId.toString();
      }
      pacienteEncontrado.value = true;
    } else {
      // Paciente no encontrado, permitir crear nuevo
      pacienteEncontrado.value = false;
    }
  } catch (error: any) {
    console.error("Error buscando paciente:", error);
    pacienteEncontrado.value = false;
  } finally {
    buscandoPaciente.value = false;
  }
};

const guardarAdmision = async () => {
  if (!formValido.value) return;

  guardandoAdmision.value = true;
  errorMessage.value = "";

  try {
    // Llamar a la API que conecta con n8n
    const response = await $fetch("/api/admisiones", {
      method: "POST",
      body: formAdmision,
    });

    if (response.success) {
      // Cerrar modal y refrescar lista
      showNuevaAdmision.value = false;
      refreshAdmisiones();
      // Mostrar mensaje de éxito (podría usarse un toast)
      alert(`Admisión creada exitosamente: ${response.data?.codigo || ""}`);
    }
  } catch (error: any) {
    console.error("Error guardando admisión:", error);
    errorMessage.value =
      error.data?.message ||
      "Error al guardar la admisión. Verifique que n8n esté ejecutándose.";
  } finally {
    guardandoAdmision.value = false;
  }
};

const verAdmision = (admision: any) => {
  console.log("Ver admisión:", admision);
  // TODO: Navegar a detalle de admisión
};
</script>
