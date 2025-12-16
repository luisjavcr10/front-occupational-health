<template>
  <div>
    <!-- Page Header -->
    <div
      class="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
    >
      <div>
        <h1 class="page-title">Historia Clínica Ocupacional</h1>
        <p class="page-description">
          Repositorio central de información médica de los pacientes
        </p>
      </div>
    </div>

    <!-- Búsqueda de Paciente -->
    <div class="card mb-6">
      <div class="card-body">
        <h3 class="section-title">Buscar Paciente</h3>
        <div class="flex gap-4">
          <div class="flex-1 max-w-md">
            <div class="relative">
              <input
                v-model="searchDni"
                type="text"
                placeholder="Ingrese DNI del paciente"
                class="input pl-10"
                maxlength="8"
                @keyup.enter="buscarPaciente"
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
          <button @click="buscarPaciente" class="btn-primary p-2 rounded">Buscar</button>
        </div>

        <!-- Paciente encontrado -->
        <div
          v-if="pacienteSeleccionado"
          class="mt-4 p-4 bg-success-50 border border-success-200 rounded-lg"
        >
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-4">
              <div
                class="w-12 h-12 bg-success-100 rounded-full flex items-center justify-center"
              >
                <span class="text-lg font-semibold text-success-700">
                  {{ pacienteSeleccionado.nombre.charAt(0)
                  }}{{ pacienteSeleccionado.apellido.charAt(0) }}
                </span>
              </div>
              <div>
                <p class="font-semibold text-gray-900">
                  {{ pacienteSeleccionado.nombre }}
                  {{ pacienteSeleccionado.apellido }}
                </p>
                <p class="text-sm text-gray-600">
                  DNI: {{ pacienteSeleccionado.dni }} |
                  {{ pacienteSeleccionado.edad }} años |
                  {{
                    pacienteSeleccionado.sexo === "M" ? "Masculino" : "Femenino"
                  }}
                </p>
                <p class="text-sm text-gray-500">
                  {{ pacienteSeleccionado.empresa }}
                </p>
              </div>
            </div>
            <button @click="nuevaEntrada" class="btn-primary">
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
              Nueva Entrada
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Historial Clínico -->
    <div v-if="pacienteSeleccionado" class="space-y-6">
      <!-- Timeline de entradas -->
      <div class="card">
        <div class="card-header">
          <h3 class="font-semibold text-gray-900">Historial Clínico</h3>
        </div>
        <div class="card-body">
          <div class="space-y-6">
            <div
              v-for="entrada in historialClinico"
              :key="entrada.id"
              class="relative pl-8 pb-6 border-l-2 border-gray-200 last:pb-0"
            >
              <!-- Dot -->
              <div
                class="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary-600 border-4 border-white"
              ></div>

              <!-- Content -->
              <div
                class="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors"
              >
                <div class="flex items-start justify-between mb-3">
                  <div>
                    <p class="font-semibold text-gray-900">
                      {{ entrada.tipo }}
                    </p>
                    <p class="text-sm text-gray-500">
                      {{ entrada.fecha }} • Dr. {{ entrada.medico }}
                    </p>
                  </div>
                  <button
                    @click="verEntrada(entrada)"
                    class="text-primary-600 hover:text-primary-700 text-sm font-medium"
                  >
                    Ver detalles →
                  </button>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p class="text-gray-500">Diagnóstico:</p>
                    <p class="text-gray-900">{{ entrada.diagnostico }}</p>
                  </div>
                  <div>
                    <p class="text-gray-500">Concepto:</p>
                    <span :class="getConceptoBadge(entrada.concepto)">{{
                      entrada.concepto
                    }}</span>
                  </div>
                </div>

                <!-- Exámenes realizados -->
                <div
                  v-if="entrada.examenes.length > 0"
                  class="mt-3 pt-3 border-t border-gray-200"
                >
                  <p class="text-xs text-gray-500 mb-2">Exámenes realizados:</p>
                  <div class="flex flex-wrap gap-2">
                    <span
                      v-for="examen in entrada.examenes"
                      :key="examen"
                      class="badge-gray"
                      >{{ examen }}</span
                    >
                  </div>
                </div>

                <!-- Adjuntos -->
                <div
                  v-if="entrada.adjuntos > 0"
                  class="mt-3 pt-3 border-t border-gray-200 flex items-center gap-2 text-sm text-gray-500"
                >
                  <svg
                    class="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                    />
                  </svg>
                  {{ entrada.adjuntos }} archivo(s) adjunto(s)
                </div>
              </div>
            </div>
          </div>

          <!-- Empty state -->
          <div v-if="historialClinico.length === 0" class="empty-state">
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
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <h3 class="empty-state-title">Sin historial clínico</h3>
            <p class="empty-state-description">
              Este paciente aún no tiene registros en su historia clínica
            </p>
          </div>
        </div>
      </div>

      <!-- Signos Vitales - Última consulta -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="card p-4">
          <p class="text-sm text-gray-500 mb-1">Peso</p>
          <p class="text-2xl font-bold text-gray-900">
            75 <span class="text-sm font-normal">kg</span>
          </p>
        </div>
        <div class="card p-4">
          <p class="text-sm text-gray-500 mb-1">Talla</p>
          <p class="text-2xl font-bold text-gray-900">
            172 <span class="text-sm font-normal">cm</span>
          </p>
        </div>
        <div class="card p-4">
          <p class="text-sm text-gray-500 mb-1">IMC</p>
          <p class="text-2xl font-bold text-gray-900">25.4</p>
          <span class="badge-warning text-xs">Sobrepeso</span>
        </div>
        <div class="card p-4">
          <p class="text-sm text-gray-500 mb-1">Presión Arterial</p>
          <p class="text-2xl font-bold text-gray-900">
            120/80 <span class="text-sm font-normal">mmHg</span>
          </p>
        </div>
      </div>
    </div>

    <!-- Empty state inicial -->
    <div v-else class="card">
      <div class="empty-state py-16">
        <svg
          class="empty-state-icon w-16 h-16"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
          />
        </svg>
        <h3 class="empty-state-title text-lg mt-4">Buscar Paciente</h3>
        <p class="empty-state-description">
          Ingrese el DNI del paciente para ver su historia clínica
        </p>
      </div>
    </div>

    <!-- Modal Nueva Entrada -->
    <Teleport to="body">
      <div v-if="showNuevaEntrada" class="fixed inset-0 z-50 overflow-y-auto">
        <div
          class="flex items-center justify-center min-h-screen px-4 pt-4 pb-20"
        >
          <div
            class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
            @click="showNuevaEntrada = false"
          ></div>

          <div
            class="relative bg-white rounded-xl shadow-xl max-w-4xl w-full animate-fade-in"
          >
            <!-- Header -->
            <div
              class="px-6 py-4 border-b border-gray-200 flex items-center justify-between"
            >
              <h3 class="text-lg font-semibold text-gray-900">
                Nueva Entrada de Historia Clínica
              </h3>
              <button
                @click="showNuevaEntrada = false"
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

            <!-- Tabs -->
            <div class="border-b border-gray-200">
              <nav class="flex px-6 -mb-px">
                <button
                  v-for="tab in tabs"
                  :key="tab.id"
                  @click="activeTab = tab.id"
                  class="py-3 px-4 text-sm font-medium border-b-2 transition-colors"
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

            <!-- Body -->
            <div class="px-6 py-4 max-h-[60vh] overflow-y-auto">
              <!-- Tab: Consulta General -->
              <div v-show="activeTab === 'consulta'" class="space-y-4">
                <div>
                  <label class="label">Motivo de Consulta</label>
                  <textarea
                    v-model="formEntrada.motivo_consulta"
                    rows="2"
                    class="input"
                  ></textarea>
                </div>
                <div>
                  <label class="label">Examen Físico General</label>
                  <textarea
                    v-model="formEntrada.examen_fisico_general"
                    rows="3"
                    class="input"
                  ></textarea>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <label class="label">Peso (kg)</label>
                    <input
                      v-model="formEntrada.peso"
                      type="number"
                      step="0.1"
                      class="input"
                    />
                  </div>
                  <div>
                    <label class="label">Talla (cm)</label>
                    <input
                      v-model="formEntrada.talla"
                      type="number"
                      step="0.1"
                      class="input"
                    />
                  </div>
                  <div>
                    <label class="label">Presión Arterial</label>
                    <input
                      v-model="formEntrada.presion_arterial"
                      type="text"
                      placeholder="120/80"
                      class="input"
                    />
                  </div>
                  <div>
                    <label class="label">Frecuencia Cardíaca</label>
                    <input
                      v-model="formEntrada.frecuencia_cardiaca"
                      type="number"
                      class="input"
                    />
                  </div>
                </div>
                <div>
                  <label class="label">Diagnóstico</label>
                  <textarea
                    v-model="formEntrada.diagnostico"
                    rows="2"
                    class="input"
                  ></textarea>
                </div>
                <div>
                  <label class="label">Tratamiento / Indicaciones</label>
                  <textarea
                    v-model="formEntrada.tratamiento"
                    rows="2"
                    class="input"
                  ></textarea>
                </div>
              </div>

              <!-- Tab: Antecedentes -->
              <div v-show="activeTab === 'antecedentes'" class="space-y-4">
                <div>
                  <label class="label">Antecedentes Personales</label>
                  <textarea
                    v-model="formEntrada.antecedentes_personales"
                    rows="3"
                    class="input"
                    placeholder="Enfermedades previas, cirugías, hospitalizaciones..."
                  ></textarea>
                </div>
                <div>
                  <label class="label">Antecedentes Familiares</label>
                  <textarea
                    v-model="formEntrada.antecedentes_familiares"
                    rows="3"
                    class="input"
                    placeholder="Enfermedades hereditarias, antecedentes de padre/madre..."
                  ></textarea>
                </div>
                <div>
                  <label class="label">Antecedentes Laborales</label>
                  <textarea
                    v-model="formEntrada.antecedentes_laborales"
                    rows="3"
                    class="input"
                    placeholder="Trabajos anteriores, exposición a riesgos, accidentes laborales..."
                  ></textarea>
                </div>
                <div>
                  <label class="label">Alergias</label>
                  <input
                    v-model="formEntrada.alergias"
                    type="text"
                    class="input"
                    placeholder="Medicamentos, alimentos, otros..."
                  />
                </div>
                <div>
                  <label class="label">Medicación Actual</label>
                  <input
                    v-model="formEntrada.medicacion_actual"
                    type="text"
                    class="input"
                    placeholder="Medicamentos que toma actualmente..."
                  />
                </div>
              </div>

              <!-- Tab: Resultados de Exámenes -->
              <div v-show="activeTab === 'examenes'" class="space-y-4">
                <p class="text-sm text-gray-500">
                  Agregue los resultados de los exámenes realizados al paciente.
                </p>
                <!-- Por simplicidad, solo mostramos campos de texto -->
                <div>
                  <label class="label">Resultados de Laboratorio</label>
                  <textarea
                    v-model="formEntrada.resultados_lab"
                    rows="4"
                    class="input"
                    placeholder="Hemoglobina: 15.2 g/dL, Glucosa: 95 mg/dL..."
                  ></textarea>
                </div>
                <div>
                  <label class="label">Resultados de Optometría</label>
                  <textarea
                    v-model="formEntrada.resultados_opto"
                    rows="2"
                    class="input"
                    placeholder="Agudeza visual OD: 20/20, OI: 20/25..."
                  ></textarea>
                </div>
                <div>
                  <label class="label">Resultados de Audiometría</label>
                  <textarea
                    v-model="formEntrada.resultados_audio"
                    rows="2"
                    class="input"
                    placeholder="Audición normal bilateral..."
                  ></textarea>
                </div>
              </div>

              <!-- Tab: Adjuntos -->
              <div v-show="activeTab === 'adjuntos'" class="space-y-4">
                <div
                  class="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center"
                >
                  <svg
                    class="mx-auto h-12 w-12 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                  <p class="mt-2 text-sm text-gray-600">
                    <label
                      class="text-primary-600 hover:text-primary-700 cursor-pointer font-medium"
                    >
                      Subir archivos
                      <input
                        type="file"
                        multiple
                        class="hidden"
                        @change="handleFileUpload"
                      />
                    </label>
                    o arrastrar y soltar
                  </p>
                  <p class="text-xs text-gray-500 mt-1">
                    PDF, JPG, PNG hasta 10MB
                  </p>
                </div>
              </div>
            </div>

            <!-- Footer -->
            <div
              class="px-6 py-4 border-t border-gray-200 flex justify-end gap-3"
            >
              <button @click="showNuevaEntrada = false" class="btn-secondary">
                Cancelar
              </button>
              <button @click="guardarEntrada" class="btn-primary">
                Guardar Entrada
              </button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
// Estado
const searchDni = ref("");
const pacienteSeleccionado = ref<any>(null);
const showNuevaEntrada = ref(false);
const activeTab = ref("consulta");

const tabs = [
  { id: "consulta", name: "Consulta General" },
  { id: "antecedentes", name: "Antecedentes" },
  { id: "examenes", name: "Resultados de Exámenes" },
  { id: "adjuntos", name: "Archivos Adjuntos" },
];

// Formulario de nueva entrada
const formEntrada = reactive({
  motivo_consulta: "",
  examen_fisico_general: "",
  peso: null,
  talla: null,
  presion_arterial: "",
  frecuencia_cardiaca: null,
  diagnostico: "",
  tratamiento: "",
  antecedentes_personales: "",
  antecedentes_familiares: "",
  antecedentes_laborales: "",
  alergias: "",
  medicacion_actual: "",
  resultados_lab: "",
  resultados_opto: "",
  resultados_audio: "",
});

// Datos de ejemplo
const historialClinico = ref<any[]>([]);

// Métodos
const buscarPaciente = () => {
  if (searchDni.value.length === 8) {
    // Simular búsqueda
    pacienteSeleccionado.value = {
      id: 1,
      dni: searchDni.value,
      nombre: "Juan Carlos",
      apellido: "Pérez García",
      edad: 35,
      sexo: "M",
      empresa: "Minera ABC S.A.C.",
    };
    // Cargar historial
    historialClinico.value = [
      {
        id: 1,
        tipo: "Examen Pre-empleo",
        fecha: "10 Dic 2024",
        medico: "Roberto Sánchez",
        diagnostico: "Paciente en buen estado de salud general",
        concepto: "Apto",
        examenes: ["Laboratorio", "Optometría", "Audiometría", "Psicología"],
        adjuntos: 3,
      },
      {
        id: 2,
        tipo: "Examen Periódico",
        fecha: "15 Jun 2024",
        medico: "María López",
        diagnostico: "Control periódico normal. Se recomienda control de peso.",
        concepto: "Apto",
        examenes: ["Laboratorio", "Optometría"],
        adjuntos: 2,
      },
      {
        id: 3,
        tipo: "Examen Pre-empleo",
        fecha: "20 Ene 2023",
        medico: "Roberto Sánchez",
        diagnostico: "Evaluación inicial satisfactoria",
        concepto: "Apto",
        examenes: [
          "Laboratorio",
          "Optometría",
          "Audiometría",
          "Psicología",
          "Rx Tórax",
        ],
        adjuntos: 5,
      },
    ];
  }
};

const nuevaEntrada = () => {
  showNuevaEntrada.value = true;
  activeTab.value = "consulta";
};

const verEntrada = (entrada: any) => {
  console.log("Ver entrada:", entrada);
};

const guardarEntrada = () => {
  console.log("Guardando entrada:", formEntrada);
  showNuevaEntrada.value = false;
};

const handleFileUpload = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files) {
    console.log("Archivos seleccionados:", target.files);
  }
};

const getConceptoBadge = (concepto: string) => {
  const badges: Record<string, string> = {
    Apto: "badge-success",
    "No Apto": "badge-danger",
    "Apto con Restricciones": "badge-warning",
    Aplazado: "badge-gray",
  };
  return badges[concepto] || "badge-gray";
};
</script>
