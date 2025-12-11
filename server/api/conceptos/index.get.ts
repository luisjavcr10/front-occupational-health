// API: Listar conceptos de aptitud
import prisma from '../../utils/prisma'

defineRouteMeta({
    openAPI: {
        tags: ['Conceptos de Aptitud'],
        summary: 'Listar conceptos de aptitud',
        description: 'Obtiene la lista de conceptos de aptitud con paginación y filtros por estado, concepto y búsqueda.',
        parameters: [
            { name: 'page', in: 'query', schema: { type: 'integer', default: 1 }, description: 'Número de página' },
            { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 }, description: 'Cantidad por página' },
            { name: 'search', in: 'query', schema: { type: 'string' }, description: 'Buscar por código, DNI o nombre' },
            { name: 'concepto', in: 'query', schema: { type: 'string', enum: ['Apto', 'Apto con restricciones', 'No apto', 'Apto con observación'] }, description: 'Filtrar por concepto' },
            { name: 'estado', in: 'query', schema: { type: 'string', enum: ['Borrador', 'Emitido', 'Anulado'] }, description: 'Filtrar por estado' }
        ],
        responses: {
            200: {
                description: 'Lista de conceptos de aptitud',
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            properties: {
                                success: { type: 'boolean' },
                                data: { type: 'array', items: { type: 'object' } },
                                pagination: { type: 'object' }
                            }
                        }
                    }
                }
            },
            500: { description: 'Error del servidor' }
        }
    }
})

export default defineEventHandler(async (event) => {

    const query = getQuery(event)
    const page = parseInt(query.page as string) || 1
    const limit = parseInt(query.limit as string) || 20
    const search = query.search as string || ''
    const concepto = query.concepto as string || ''
    const estado = query.estado as string || ''

    try {
        const where: any = {}

        if (search) {
            where.OR = [
                { codigo: { contains: search, mode: 'insensitive' } },
                { admision: { paciente: { dni: { contains: search } } } },
                { admision: { paciente: { nombre: { contains: search, mode: 'insensitive' } } } },
            ]
        }

        if (concepto) {
            where.concepto = concepto
        }

        if (estado) {
            where.estado = estado
        }

        const [conceptos, total] = await Promise.all([
            prisma.conceptoAptitud.findMany({
                where,
                include: {
                    admision: {
                        include: {
                            paciente: { select: { nombre: true, apellido: true } },
                            empresa: { select: { razonSocial: true } }
                        }
                    },
                    medico: { select: { nombre: true, apellido: true } }
                },
                skip: (page - 1) * limit,
                take: limit,
                orderBy: { createdAt: 'desc' }
            }),
            prisma.conceptoAptitud.count({ where })
        ])

        return {
            success: true,
            data: conceptos.map(c => ({
                id: c.id,
                codigo: c.codigo,
                paciente: `${c.admision.paciente.nombre} ${c.admision.paciente.apellido}`,
                empresa: c.admision.empresa?.razonSocial || 'Particular',
                tipo: c.tipoEvaluacion,
                concepto: c.concepto,
                fechaEmision: c.fechaEmision.toISOString().split('T')[0],
                fechaVencimiento: c.fechaVencimiento?.toISOString().split('T')[0] || '-',
                estado: c.estado,
                medico: c.medico ? `${c.medico.nombre} ${c.medico.apellido}` : null
            })),
            pagination: { page, limit, total, totalPages: Math.ceil(total / limit) }
        }
    } catch (error: any) {
        console.error('Error fetching conceptos:', error)
        throw createError({ statusCode: 500, message: 'Error al obtener conceptos' })
    }
})
