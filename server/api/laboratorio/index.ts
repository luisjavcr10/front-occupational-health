// API: Listar muestras de laboratorio
import prisma from '../../utils/prisma'

defineRouteMeta({
    openAPI: {
        tags: ['Laboratorio'],
        summary: 'Listar muestras de laboratorio',
        description: 'Obtiene la lista de muestras del laboratorio con paginación y filtros',
        parameters: [
            { name: 'page', in: 'query', schema: { type: 'integer', default: 1 }, description: 'Número de página' },
            { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 }, description: 'Cantidad por página' },
            { name: 'estado', in: 'query', schema: { type: 'string', enum: ['Recibida', 'En Proceso', 'Completada', 'Rechazada'] }, description: 'Filtrar por estado' }
        ],
        responses: {
            200: { description: 'Lista de muestras obtenida exitosamente' },
            500: { description: 'Error del servidor' }
        }
    }
})

export default defineEventHandler(async (event) => {
    const query = getQuery(event)
    const page = parseInt(query.page as string) || 1
    const limit = parseInt(query.limit as string) || 20
    const estado = query.estado as string || ''

    try {
        const where: any = {}

        if (estado) {
            where.estado = estado
        }

        const [muestras, total] = await Promise.all([
            prisma.laboratorioMuestra.findMany({
                where,
                include: {
                    admisionExamen: {
                        include: {
                            tipoExamen: { select: { nombre: true, categoria: true } },
                            admision: {
                                include: {
                                    paciente: { select: { id: true, nombre: true, apellido: true, dni: true } }
                                }
                            }
                        }
                    },
                    resultados: true
                },
                skip: (page - 1) * limit,
                take: limit,
                orderBy: { createdAt: 'desc' }
            }),
            prisma.laboratorioMuestra.count({ where })
        ])

        // Calcular estadísticas
        const [pendientes, enProceso, completadasHoy, sinValidar] = await Promise.all([
            prisma.laboratorioMuestra.count({ where: { estado: 'Recibida' } }),
            prisma.laboratorioMuestra.count({ where: { estado: 'En Proceso' } }),
            prisma.laboratorioMuestra.count({
                where: {
                    estado: 'Completada',
                    fechaEntrega: {
                        gte: new Date(new Date().setHours(0, 0, 0, 0))
                    }
                }
            }),
            prisma.laboratorioResultado.count({ where: { validado: false } })
        ])

        // Formatear datos para el frontend
        const formattedMuestras = muestras.map(m => ({
            id: m.id,
            codigo: m.codigoMuestra,
            paciente: m.admisionExamen.admision.paciente
                ? `${m.admisionExamen.admision.paciente.nombre} ${m.admisionExamen.admision.paciente.apellido}`
                : 'Sin paciente',
            tipo_muestra: m.tipoMuestra,
            analisis: m.admisionExamen.tipoExamen.nombre,
            fecha_recepcion: new Date(m.fechaRecepcion).toLocaleString('es-PE'),
            estado: m.estado,
            condiciones: m.condicionesMuestra,
            resultados_count: m.resultados.length
        }))

        return {
            success: true,
            data: formattedMuestras,
            stats: {
                pendientes,
                enProceso,
                completadasHoy,
                sinValidar
            },
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        }
    } catch (error: any) {
        console.error('Error fetching muestras:', error)
        throw createError({
            statusCode: 500,
            message: 'Error al obtener muestras de laboratorio'
        })
    }
})
