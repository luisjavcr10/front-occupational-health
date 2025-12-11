// API: Listar empresas
import prisma from '../../utils/prisma'

defineRouteMeta({
    openAPI: {
        tags: ['Empresas'],
        summary: 'Listar empresas activas',
        description: 'Obtiene la lista de todas las empresas activas ordenadas por razón social. Se usa para selects en formularios.',
        responses: {
            200: {
                description: 'Lista de empresas',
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
                                            ruc: { type: 'string', example: '20123456789' },
                                            razonSocial: { type: 'string', example: 'Empresa ABC S.A.C.' },
                                            direccion: { type: 'string' },
                                            telefono: { type: 'string' },
                                            email: { type: 'string' },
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
        const empresas = await prisma.empresa.findMany({
            where: { activo: true },
            orderBy: { razonSocial: 'asc' }
        })

        return {
            success: true,
            data: empresas
        }
    } catch (error: any) {
        console.error('Error fetching empresas:', error)
        throw createError({
            statusCode: 500,
            message: 'Error al obtener empresas'
        })
    }
})
