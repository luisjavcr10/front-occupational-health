// API: Buscar paciente por DNI
import prisma from '../../utils/prisma'

defineRouteMeta({
    openAPI: {
        tags: ['Pacientes'],
        summary: 'Buscar paciente por DNI',
        description: 'Busca un paciente por su DNI (8 dígitos). Incluye información de empresa, admisiones recientes e historias clínicas.',
        parameters: [
            { name: 'dni', in: 'path', required: true, schema: { type: 'string' }, description: 'DNI del paciente (8 dígitos)', example: '12345678' }
        ],
        responses: {
            200: {
                description: 'Paciente encontrado o no encontrado',
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            properties: {
                                success: { type: 'boolean' },
                                exists: { type: 'boolean' },
                                data: { type: 'object', nullable: true },
                                message: { type: 'string' }
                            }
                        }
                    }
                }
            },
            400: { description: 'DNI inválido (debe tener 8 dígitos)' },
            500: { description: 'Error del servidor' }
        }
    }
})

export default defineEventHandler(async (event) => {

    const dni = getRouterParam(event, 'dni')

    if (!dni || dni.length !== 8) {
        throw createError({
            statusCode: 400,
            message: 'DNI inválido'
        })
    }

    try {
        const paciente = await prisma.paciente.findUnique({
            where: { dni },
            include: {
                empresa: true,
                admisiones: {
                    orderBy: { fechaAdmision: 'desc' },
                    take: 10,
                    include: {
                        examenes: {
                            include: { tipoExamen: true }
                        }
                    }
                },
                historiasClinicas: {
                    orderBy: { fechaConsulta: 'desc' },
                    take: 10,
                    include: {
                        medico: {
                            select: { nombre: true, apellido: true }
                        }
                    }
                }
            }
        })

        if (!paciente) {
            return {
                success: false,
                exists: false,
                message: 'Paciente no encontrado'
            }
        }

        return {
            success: true,
            exists: true,
            data: paciente
        }
    } catch (error: any) {
        console.error('Error buscando paciente:', error)
        throw createError({
            statusCode: 500,
            message: 'Error al buscar paciente'
        })
    }
})
