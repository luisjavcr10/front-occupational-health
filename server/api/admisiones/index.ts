// API: Manejar todas las operaciones de admisiones
import prisma from '../../utils/prisma'

defineRouteMeta({
    openAPI: {
        tags: ['Admisiones'],
        summary: 'Gestionar admisiones',
        description: 'GET: Lista admisiones con paginación y filtros. POST: Crea una nueva admisión con paciente y exámenes.',
        parameters: [
            { name: 'page', in: 'query', schema: { type: 'integer', default: 1 }, description: 'Número de página' },
            { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 }, description: 'Cantidad por página' },
            { name: 'search', in: 'query', schema: { type: 'string' }, description: 'Buscar por código, DNI o nombre' },
            { name: 'estado', in: 'query', schema: { type: 'string', enum: ['Pendiente', 'En Proceso', 'Completado', 'Cancelado'] }, description: 'Filtrar por estado' },
            { name: 'fecha', in: 'query', schema: { type: 'string', format: 'date' }, description: 'Filtrar por fecha (YYYY-MM-DD)' }
        ],
        requestBody: {
            description: 'Datos para crear nueva admisión',
            content: {
                'application/json': {
                    schema: {
                        type: 'object',
                        required: ['paciente', 'tipo_evaluacion', 'examenes', 'fecha_admision'],
                        properties: {
                            paciente: {
                                type: 'object',
                                required: ['dni', 'nombre', 'apellido', 'fecha_nacimiento', 'sexo'],
                                properties: {
                                    dni: { type: 'string', minLength: 8, maxLength: 8, example: '12345678' },
                                    nombre: { type: 'string', example: 'Juan' },
                                    apellido: { type: 'string', example: 'Pérez' },
                                    fecha_nacimiento: { type: 'string', format: 'date', example: '1990-05-15' },
                                    sexo: { type: 'string', enum: ['M', 'F'], example: 'M' },
                                    telefono: { type: 'string', example: '999888777' },
                                    email: { type: 'string', format: 'email', example: 'juan@email.com' },
                                    direccion: { type: 'string', example: 'Av. Principal 123' },
                                    cargo: { type: 'string', example: 'Operador' },
                                    area: { type: 'string', example: 'Producción' }
                                }
                            },
                            empresa_id: { type: 'integer', example: 1, description: 'ID de la empresa (opcional)' },
                            tipo_evaluacion: { type: 'string', enum: ['Pre-ocupacional', 'Periódico', 'Retiro', 'Reubicación'], example: 'Pre-ocupacional' },
                            fecha_admision: { type: 'string', format: 'date', example: '2024-12-15' },
                            hora_admision: { type: 'string', format: 'time', example: '09:00' },
                            motivo: { type: 'string', example: 'Evaluación de ingreso' },
                            examenes: { type: 'array', items: { type: 'integer' }, example: [1, 2, 3], description: 'IDs de tipos de examen' }
                        }
                    }
                }
            }
        },
        responses: {
            200: { description: 'Lista de admisiones o admisión creada exitosamente' },
            400: { description: 'Datos inválidos' },
            500: { description: 'Error del servidor' }
        }
    }
})

export default defineEventHandler(async (event) => {

    const method = getMethod(event)

    // GET: Listar admisiones
    if (method === 'GET') {
        const query = getQuery(event)
        const page = parseInt(query.page as string) || 1
        const limit = parseInt(query.limit as string) || 20
        const search = query.search as string || ''
        const estado = query.estado as string || ''
        const fecha = query.fecha as string || ''

        try {
            const where: any = {}

            if (search) {
                where.OR = [
                    { codigo: { contains: search, mode: 'insensitive' } },
                    { paciente: { dni: { contains: search } } },
                    { paciente: { nombre: { contains: search, mode: 'insensitive' } } },
                ]
            }

            if (estado) {
                where.estado = estado
            }

            if (fecha) {
                const fechaInicio = new Date(fecha)
                const fechaFin = new Date(fecha)
                fechaFin.setDate(fechaFin.getDate() + 1)
                where.fechaAdmision = { gte: fechaInicio, lt: fechaFin }
            }

            const [admisiones, total] = await Promise.all([
                prisma.admision.findMany({
                    where,
                    include: {
                        paciente: { select: { id: true, dni: true, nombre: true, apellido: true, email: true } },
                        empresa: { select: { id: true, razonSocial: true } },
                        examenes: { include: { tipoExamen: { select: { nombre: true, categoria: true } } } }
                    },
                    skip: (page - 1) * limit,
                    take: limit,
                    orderBy: { createdAt: 'desc' }
                }),
                prisma.admision.count({ where })
            ])

            return {
                success: true,
                data: admisiones,
                pagination: { page, limit, total, totalPages: Math.ceil(total / limit) }
            }
        } catch (error: any) {
            console.error('Error fetching admisiones:', error)
            throw createError({ statusCode: 500, message: 'Error al obtener admisiones' })
        }
    }

    // POST: Crear nueva admisión
    if (method === 'POST') {
        const body = await readBody(event)
        const config = useRuntimeConfig()

        console.log('=== POST /api/admisiones recibido ===')
        console.log('Body:', JSON.stringify(body, null, 2))

        // Validaciones básicas
        if (!body.paciente?.dni || body.paciente.dni.length !== 8) {
            throw createError({
                statusCode: 400,
                message: 'DNI del paciente es requerido y debe tener 8 dígitos'
            })
        }

        if (!body.tipo_evaluacion) {
            throw createError({
                statusCode: 400,
                message: 'Tipo de evaluación es requerido'
            })
        }

        if (!body.examenes || body.examenes.length === 0) {
            throw createError({
                statusCode: 400,
                message: 'Debe seleccionar al menos un examen'
            })
        }

        try {
            // Intentar con n8n primero (si está configurado y disponible)
            const n8nWebhook = config.n8nWebhookAdmision

            // DEBUG: Mostrar valores de configuración
            console.log('=== DEBUG n8n Config ===')
            console.log('n8nWebhookAdmision value:', n8nWebhook)
            console.log('n8nWebhookAdmision type:', typeof n8nWebhook)
            console.log('Is empty string?:', n8nWebhook === '')
            console.log('Full config:', JSON.stringify(config, null, 2))
            console.log('========================')

            if (n8nWebhook && n8nWebhook !== '') {
                try {
                    console.log('>>> EJECUTANDO WEBHOOK n8n:', n8nWebhook)
                    const n8nResponse = await $fetch(n8nWebhook, {
                        method: 'POST',
                        timeout: 5000,
                        body: {
                            paciente: body.paciente,
                            empresa_id: body.empresa_id ? parseInt(body.empresa_id) : null,
                            tipo_evaluacion: body.tipo_evaluacion,
                            fecha_admision: body.fecha_admision,
                            hora_admision: body.hora_admision || null,
                            motivo: body.motivo || null,
                            examenes: body.examenes.map((id: number) => ({ id })),
                            usuario_registro_id: 1,
                        }
                    })
                    console.log('n8n respondió exitosamente')
                    return n8nResponse
                } catch (n8nError: any) {
                    console.warn('n8n no disponible, usando fallback:', n8nError.message)
                }
            }

            // FALLBACK: Crear directamente en la BD
            console.log('Creando admisión directamente en BD (fallback mode)')

            // 1. Buscar o crear paciente
            let paciente = await prisma.paciente.findUnique({
                where: { dni: body.paciente.dni }
            })

            if (!paciente) {
                paciente = await prisma.paciente.create({
                    data: {
                        dni: body.paciente.dni,
                        nombre: body.paciente.nombre,
                        apellido: body.paciente.apellido,
                        fechaNacimiento: new Date(body.paciente.fecha_nacimiento),
                        sexo: body.paciente.sexo,
                        telefono: body.paciente.telefono || null,
                        email: body.paciente.email || null,
                        direccion: body.paciente.direccion || null,
                        cargo: body.paciente.cargo || null,
                        area: body.paciente.area || null,
                        empresaId: body.empresa_id ? parseInt(body.empresa_id) : null,
                    }
                })
                console.log('Paciente creado:', paciente.id)
            } else {
                console.log('Paciente existente:', paciente.id)
            }

            // 2. Generar código
            const year = new Date().getFullYear()
            const count = await prisma.admision.count({
                where: { codigo: { startsWith: `ADM-${year}` } }
            })
            const codigo = `ADM-${year}-${String(count + 1).padStart(5, '0')}`

            // 3. Calcular totales
            const tiposExamen = await prisma.tipoExamen.findMany({
                where: { id: { in: body.examenes } }
            })

            const subtotal = tiposExamen.reduce((sum, ex) => sum + Number(ex.precio), 0)
            const igv = subtotal * 0.18
            const total = subtotal + igv

            // 4. Crear admisión
            const admision = await prisma.admision.create({
                data: {
                    codigo,
                    pacienteId: paciente.id,
                    empresaId: body.empresa_id ? parseInt(body.empresa_id) : null,
                    tipoEvaluacion: body.tipo_evaluacion,
                    fechaAdmision: new Date(body.fecha_admision),
                    motivo: body.motivo || null,
                    estado: 'Pendiente',
                    subtotal,
                    igv,
                    total,
                    examenes: {
                        create: body.examenes.map((examenId: number) => ({
                            tipoExamenId: examenId,
                            fechaProgramada: new Date(body.fecha_admision),
                            estado: 'Programado'
                        }))
                    }
                },
                include: {
                    paciente: true,
                    empresa: true,
                    examenes: { include: { tipoExamen: true } }
                }
            })

            console.log('Admisión creada:', admision.codigo)

            return {
                success: true,
                message: 'Admisión creada exitosamente',
                data: {
                    codigo: admision.codigo,
                    id: admision.id,
                    paciente: `${admision.paciente.nombre} ${admision.paciente.apellido}`,
                    total: admision.total,
                    estado: admision.estado,
                    examenes: admision.examenes.length
                }
            }

        } catch (error: any) {
            console.error('Error creando admisión:', error)

            if (error.code === 'P2002') {
                throw createError({
                    statusCode: 409,
                    message: 'Ya existe una admisión con este código'
                })
            }

            throw createError({
                statusCode: 500,
                message: error.message || 'Error al crear la admisión'
            })
        }
    }

    // Método no soportado
    throw createError({
        statusCode: 405,
        message: `Método ${method} no permitido`
    })
})
