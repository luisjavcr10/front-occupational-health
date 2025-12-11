// API: Obtener historia clínica de un paciente
import prisma from '../../utils/prisma'

defineRouteMeta({
    openAPI: {
        tags: ['Historia Clínica'],
        summary: 'Obtener historia clínica de paciente',
        description: 'Obtiene el historial médico completo de un paciente incluyendo datos personales, consultas previas, signos vitales y exámenes realizados.',
        parameters: [
            { name: 'pacienteId', in: 'path', required: true, schema: { type: 'integer' }, description: 'ID del paciente' }
        ],
        responses: {
            200: {
                description: 'Historia clínica del paciente',
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            properties: {
                                success: { type: 'boolean' },
                                data: {
                                    type: 'object',
                                    properties: {
                                        paciente: {
                                            type: 'object',
                                            properties: {
                                                id: { type: 'integer' },
                                                dni: { type: 'string' },
                                                nombre: { type: 'string' },
                                                apellido: { type: 'string' },
                                                edad: { type: 'integer' },
                                                sexo: { type: 'string' },
                                                empresa: { type: 'string' },
                                                cargo: { type: 'string' },
                                                area: { type: 'string' }
                                            }
                                        },
                                        historial: { type: 'array', items: { type: 'object' } },
                                        ultimosSignosVitales: { type: 'object', nullable: true }
                                    }
                                }
                            }
                        }
                    }
                }
            },
            400: { description: 'ID de paciente requerido' },
            404: { description: 'Paciente no encontrado' },
            500: { description: 'Error del servidor' }
        }
    }
})

export default defineEventHandler(async (event) => {

    const pacienteId = getRouterParam(event, 'pacienteId')

    if (!pacienteId) {
        throw createError({
            statusCode: 400,
            message: 'ID de paciente requerido'
        })
    }

    try {
        const historias = await prisma.historiaClinica.findMany({
            where: { pacienteId: parseInt(pacienteId) },
            include: {
                medico: {
                    select: { nombre: true, apellido: true }
                },
                admision: {
                    select: { codigo: true, tipoEvaluacion: true }
                },
                resultadosExamen: {
                    include: {
                        tipoExamen: { select: { nombre: true, categoria: true } }
                    }
                },
                adjuntos: {
                    select: { id: true, nombreOriginal: true, tipoArchivo: true, urlArchivo: true }
                }
            },
            orderBy: { fechaConsulta: 'desc' }
        })

        // Obtener datos del paciente
        const paciente = await prisma.paciente.findUnique({
            where: { id: parseInt(pacienteId) },
            include: {
                empresa: { select: { razonSocial: true } }
            }
        })

        if (!paciente) {
            throw createError({
                statusCode: 404,
                message: 'Paciente no encontrado'
            })
        }

        // Calcular edad
        const hoy = new Date()
        const nacimiento = new Date(paciente.fechaNacimiento)
        let edad = hoy.getFullYear() - nacimiento.getFullYear()
        const mes = hoy.getMonth() - nacimiento.getMonth()
        if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
            edad--
        }

        return {
            success: true,
            data: {
                paciente: {
                    id: paciente.id,
                    dni: paciente.dni,
                    nombre: paciente.nombre,
                    apellido: paciente.apellido,
                    edad,
                    sexo: paciente.sexo,
                    empresa: paciente.empresa?.razonSocial || 'Particular',
                    cargo: paciente.cargo,
                    area: paciente.area
                },
                historial: historias.map(h => ({
                    id: h.id,
                    tipo: h.admision?.tipoEvaluacion || 'Consulta',
                    fecha: h.fechaConsulta.toLocaleDateString('es-PE'),
                    medico: h.medico ? `${h.medico.nombre} ${h.medico.apellido}` : 'Sin asignar',
                    diagnostico: h.diagnostico || 'Sin diagnóstico',
                    concepto: 'Apto', // TODO: obtener del concepto de aptitud relacionado
                    examenes: h.resultadosExamen.map(r => r.tipoExamen.nombre),
                    adjuntos: h.adjuntos.length
                })),
                ultimosSignosVitales: historias[0] ? {
                    peso: historias[0].peso?.toNumber() || null,
                    talla: historias[0].talla?.toNumber() || null,
                    imc: historias[0].imc?.toNumber() || null,
                    presionArterial: historias[0].presionArterial,
                    frecuenciaCardiaca: historias[0].frecuenciaCardiaca
                } : null
            }
        }
    } catch (error: any) {
        console.error('Error fetching historia clínica:', error)
        if (error.statusCode === 404) throw error
        throw createError({
            statusCode: 500,
            message: 'Error al obtener historia clínica'
        })
    }
})
