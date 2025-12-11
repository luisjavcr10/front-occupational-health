// Tipos principales del sistema

// ==================== USUARIOS Y ROLES ====================
export interface Role {
    id: number
    nombre: string
    descripcion: string
    permisos: Record<string, boolean>
}

export interface User {
    id: number
    username: string
    email: string
    nombre: string
    apellido: string
    dni: string
    telefono?: string
    rol: Role
    activo: boolean
    ultimo_login?: string
    created_at: string
}

export interface LoginCredentials {
    username: string
    password: string
}

export interface AuthResponse {
    token: string
    user: User
}

// ==================== EMPRESAS Y PACIENTES ====================
export interface Empresa {
    id: number
    ruc: string
    razon_social: string
    direccion?: string
    telefono?: string
    email?: string
    contacto_nombre?: string
    activo: boolean
}

export interface Paciente {
    id: number
    dni: string
    nombre: string
    apellido: string
    fecha_nacimiento: string
    sexo: 'M' | 'F'
    telefono?: string
    email?: string
    direccion?: string
    empresa_id?: number
    empresa?: Empresa
    cargo?: string
    area?: string
    foto_url?: string
    activo: boolean
    created_at: string
}

export interface DocumentoPaciente {
    id: number
    paciente_id: number
    tipo_documento: string
    nombre_archivo: string
    url_archivo: string
    descripcion?: string
    created_at: string
}

// ==================== ADMISIONES ====================
export interface TipoExamen {
    id: number
    codigo: string
    nombre: string
    descripcion?: string
    categoria: string
    precio: number
    duracion_minutos: number
    requiere_ayuno: boolean
    activo: boolean
}

export interface Admision {
    id: number
    codigo: string
    paciente_id: number
    paciente?: Paciente
    empresa_id?: number
    empresa?: Empresa
    usuario_registro_id: number
    tipo_evaluacion: 'Pre-empleo' | 'Periódico' | 'Retiro' | 'Reubicación'
    fecha_admision: string
    hora_admision?: string
    motivo?: string
    observaciones?: string
    estado: 'Pendiente' | 'En Proceso' | 'Completado' | 'Cancelado'
    subtotal: number
    igv: number
    total: number
    examenes?: AdmisionExamen[]
    created_at: string
}

export interface AdmisionExamen {
    id: number
    admision_id: number
    tipo_examen_id: number
    tipo_examen?: TipoExamen
    fecha_programada: string
    hora_inicio?: string
    hora_fin?: string
    consultorio?: string
    medico_id?: number
    medico?: User
    estado: 'Programado' | 'En Proceso' | 'Completado' | 'Cancelado' | 'No Asistió'
    observaciones?: string
}

// ==================== HISTORIA CLÍNICA ====================
export interface HistoriaClinica {
    id: number
    paciente_id: number
    paciente?: Paciente
    admision_id?: number
    medico_id?: number
    medico?: User
    fecha_consulta: string
    hora_consulta?: string
    motivo_consulta?: string
    antecedentes_personales?: string
    antecedentes_familiares?: string
    antecedentes_laborales?: string
    antecedentes_patologicos?: string
    alergias?: string
    medicacion_actual?: string
    peso?: number
    talla?: number
    imc?: number
    presion_arterial?: string
    frecuencia_cardiaca?: number
    frecuencia_respiratoria?: number
    temperatura?: number
    saturacion_oxigeno?: number
    examen_fisico_general?: string
    examen_fisico_regional?: string
    diagnostico?: string
    diagnostico_cie10?: string
    tratamiento?: string
    recomendaciones?: string
    observaciones?: string
    adjuntos?: HistoriaClinicaAdjunto[]
    resultados_examen?: ResultadoExamen[]
    created_at: string
}

export interface HistoriaClinicaAdjunto {
    id: number
    historia_clinica_id: number
    nombre_archivo: string
    nombre_original: string
    tipo_archivo: string
    url_archivo: string
    tamano_bytes?: number
    descripcion?: string
    tipo_documento: string
    created_at: string
}

export interface ResultadoExamen {
    id: number
    historia_clinica_id: number
    admision_examen_id?: number
    tipo_examen_id: number
    tipo_examen?: TipoExamen
    medico_id?: number
    medico?: User
    fecha_realizacion: string
    resultado: Record<string, any>
    conclusion: 'Normal' | 'Anormal' | 'Patológico'
    observaciones?: string
    archivo_adjunto_url?: string
    created_at: string
}

// ==================== LABORATORIO ====================
export interface LaboratorioMuestra {
    id: number
    admision_examen_id: number
    admision_examen?: AdmisionExamen
    codigo_muestra: string
    tipo_muestra?: string
    fecha_recepcion: string
    fecha_procesamiento?: string
    fecha_entrega?: string
    estado: 'Recibida' | 'En Proceso' | 'Completada' | 'Cancelada' | 'Rechazada'
    temperatura_recepcion?: number
    condiciones_muestra?: string
    usuario_recepcion_id?: number
    observaciones?: string
    resultados?: LaboratorioResultado[]
}

export interface LaboratorioResultado {
    id: number
    muestra_id: number
    nombre_analisis: string
    resultado: string
    unidad?: string
    valores_referencia?: string
    estado: 'Normal' | 'Anormal' | 'Crítico'
    metodo?: string
    observaciones?: string
    validado: boolean
    created_at: string
}

// ==================== CONCEPTO DE APTITUD ====================
export interface ConceptoAptitud {
    id: number
    codigo: string
    admision_id: number
    admision?: Admision
    medico_id: number
    medico?: User
    tipo_evaluacion: string
    puesto_trabajo?: string
    riesgos_expuestos?: string
    concepto: 'Apto' | 'No Apto' | 'Apto con Restricciones' | 'Aplazado'
    restricciones?: string
    recomendaciones?: string
    observaciones?: string
    fecha_emision: string
    fecha_vencimiento?: string
    firma_digital_url?: string
    codigo_verificacion?: string
    estado: 'Borrador' | 'Emitido' | 'Anulado'
    created_at: string
}

// ==================== FACTURACIÓN ====================
export interface Factura {
    id: number
    numero_factura: string
    tipo_comprobante: 'Factura' | 'Boleta' | 'Nota de Crédito'
    admision_id?: number
    admision?: Admision
    empresa_id?: number
    empresa?: Empresa
    paciente_id?: number
    paciente?: Paciente
    cliente_tipo_documento?: string
    cliente_numero_documento?: string
    cliente_nombre?: string
    cliente_direccion?: string
    subtotal: number
    igv: number
    total: number
    moneda: string
    fecha_emision: string
    fecha_vencimiento?: string
    estado: 'Pendiente' | 'Pagada' | 'Parcial' | 'Vencida' | 'Anulada'
    detalles?: FacturaDetalle[]
    pagos?: Pago[]
    created_at: string
}

export interface FacturaDetalle {
    id: number
    factura_id: number
    tipo_examen_id?: number
    tipo_examen?: TipoExamen
    descripcion: string
    cantidad: number
    precio_unitario: number
    subtotal: number
}

export interface Pago {
    id: number
    factura_id: number
    monto: number
    fecha_pago: string
    metodo_pago: string
    referencia?: string
    banco?: string
    observaciones?: string
    created_at: string
}

// ==================== INVENTARIO ====================
export interface CategoriaInventario {
    id: number
    nombre: string
    descripcion?: string
}

export interface ProductoInventario {
    id: number
    categoria_id?: number
    categoria?: CategoriaInventario
    codigo: string
    nombre: string
    descripcion?: string
    unidad_medida: string
    stock_minimo: number
    stock_actual: number
    stock_maximo?: number
    precio_unitario?: number
    ubicacion?: string
    lote?: string
    fecha_vencimiento?: string
    activo: boolean
}

export interface MovimientoInventario {
    id: number
    producto_id: number
    producto?: ProductoInventario
    tipo_movimiento: 'Entrada' | 'Salida' | 'Ajuste'
    cantidad: number
    stock_anterior: number
    stock_nuevo: number
    motivo?: string
    documento_referencia?: string
    observaciones?: string
    usuario_registro_id?: number
    fecha_movimiento: string
}

export interface AlertaStock {
    id: number
    producto_id: number
    producto?: ProductoInventario
    tipo_alerta: 'Stock Bajo' | 'Próximo a Vencer' | 'Vencido'
    mensaje: string
    leido: boolean
    created_at: string
}

// ==================== TIPOS AUXILIARES ====================
export interface PaginatedResponse<T> {
    data: T[]
    total: number
    page: number
    limit: number
    totalPages: number
}

export interface ApiResponse<T> {
    success: boolean
    data?: T
    message?: string
    error?: string
}

export interface DashboardStats {
    admisiones_hoy: number
    admisiones_pendientes: number
    pacientes_total: number
    examenes_pendientes: number
    facturas_pendientes: number
    conceptos_emitidos_mes: number
}

export interface SelectOption {
    value: string | number
    label: string
}
