// API: Listar todos los pacientes con paginación
import prisma from '../../utils/prisma'

defineRouteMeta({
    openAPI: {
        tags: ['Pacientes'],
        summary: 'Listar pacientes',
        description: 'Obtiene la lista de pacientes registrados con paginación y búsqueda por DNI, nombre o apellido.',
        parameters: [
            { name: 'page', in: 'query', schema: { type: 'integer', default: 1 }, description: 'Número de página' },
            { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 }, description: 'Cantidad por página' },
            { name: 'search', in: 'query', schema: { type: 'string' }, description: 'Buscar por DNI, nombre o apellido' }
        ],
        responses: {
            200: {
                description: 'Lista de pacientes',
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            properties: {
                                success: { type: 'boolean', example: true },
                                data: { type: 'array', items: { type: 'object' } },
                                pagination: {
                                    type: 'object',
                                    properties: {
                                        page: { type: 'integer' },
                                        limit: { type: 'integer' },
                                        total: { type: 'integer' },
                                        totalPages: { type: 'integer' }
                                    }
                                }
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

    try {
        const where = search ? {
            OR: [
                { dni: { contains: search } },
                { nombre: { contains: search, mode: 'insensitive' as const } },
                { apellido: { contains: search, mode: 'insensitive' as const } },
            ]
        } : {}

        const [pacientes, total] = await Promise.all([
            prisma.paciente.findMany({
                where,
                include: {
                    empresa: {
                        select: { id: true, razonSocial: true }
                    }
                },
                skip: (page - 1) * limit,
                take: limit,
                orderBy: { createdAt: 'desc' }
            }),
            prisma.paciente.count({ where })
        ])

        return {
            success: true,
            data: pacientes,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        }
    } catch (error: any) {
        console.error('Error fetching pacientes:', error)
        throw createError({
            statusCode: 500,
            message: 'Error al obtener pacientes'
        })
    }
})
