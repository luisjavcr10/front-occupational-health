// API: Listar tipos de examen
import prisma from '../../utils/prisma'

defineRouteMeta({
    openAPI: {
        tags: ['Tipos de Examen'],
        summary: 'Listar tipos de examen',
        description: 'Obtiene la lista de todos los tipos de examen activos ordenados por categoría. Se usa para seleccionar exámenes en admisiones.',
        responses: {
            200: {
                description: 'Lista de tipos de examen',
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            properties: {
                                success: { type: 'boolean', example: true },
                                data: {
                                    type: 'array',
                                    items: {
                                        type: 'object',
                                        properties: {
                                            id: { type: 'integer' },
                                            codigo: { type: 'string', example: 'EX001' },
                                            nombre: { type: 'string', example: 'Examen Médico General' },
                                            descripcion: { type: 'string' },
                                            categoria: { type: 'string', example: 'Medicina' },
                                            precio: { type: 'number', example: 50.00 },
                                            duracionMinutos: { type: 'integer', example: 30 },
                                            requiereAyuno: { type: 'boolean' },
                                            indicaciones: { type: 'string' },
                                            activo: { type: 'boolean' }
                                        }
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

export default defineEventHandler(async () => {

    try {
        const tiposExamen = await prisma.tipoExamen.findMany({
            where: { activo: true },
            orderBy: { categoria: 'asc' }
        })

        return {
            success: true,
            data: tiposExamen
        }
    } catch (error: any) {
        console.error('Error fetching tipos de examen:', error)
        throw createError({
            statusCode: 500,
            message: 'Error al obtener tipos de examen'
        })
    }
})
