// API: Obtener estadísticas del dashboard
import prisma from '../../utils/prisma'

defineRouteMeta({
    openAPI: {
        tags: ['Dashboard'],
        summary: 'Obtener estadísticas del dashboard',
        description: 'Retorna las estadísticas principales del sistema: admisiones del día, exámenes pendientes, conceptos emitidos, facturación del mes, admisiones recientes, próximas citas y alertas de stock.',
        responses: {
            200: {
                description: 'Estadísticas del dashboard',
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            properties: {
                                success: { type: 'boolean' },
                                data: {
                                    type: 'object',
                                    properties: {
                                        stats: {
                                            type: 'object',
                                            properties: {
                                                admisionesHoy: { type: 'integer' },
                                                admisionesChange: { type: 'integer', description: 'Porcentaje de cambio vs ayer' },
                                                examenesPendientes: { type: 'integer' },
                                                conceptosEmitidos: { type: 'integer' },
                                                conceptosChange: { type: 'integer', description: 'Porcentaje de cambio vs mes anterior' },
                                                facturacionMes: { type: 'number' }
                                            }
                                        },
                                        admisionesRecientes: { type: 'array', items: { type: 'object' } },
                                        proximasCitas: { type: 'array', items: { type: 'object' } },
                                        alertas: { type: 'array', items: { type: 'object' } }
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
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        const tomorrow = new Date(today)
        tomorrow.setDate(tomorrow.getDate() + 1)

        // Inicio del mes actual
        const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1)

        // Inicio del mes anterior
        const startOfLastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1)
        const endOfLastMonth = new Date(today.getFullYear(), today.getMonth(), 0)

        // Estadísticas en paralelo
        const [
            admisionesHoy,
            admisionesAyer,
            examenesPendientes,
            conceptosEmitidosMes,
            conceptosEmitidosMesAnterior,
            admisionesRecientes,
            proximasCitas,
            alertasStock,
            totalFacturadoMes
        ] = await Promise.all([
            // Admisiones de hoy
            prisma.admision.count({
                where: {
                    fechaAdmision: {
                        gte: today,
                        lt: tomorrow
                    }
                }
            }),
            // Admisiones de ayer (para calcular % cambio)
            prisma.admision.count({
                where: {
                    fechaAdmision: {
                        gte: new Date(today.getTime() - 24 * 60 * 60 * 1000),
                        lt: today
                    }
                }
            }),
            // Exámenes pendientes
            prisma.admisionExamen.count({
                where: { estado: 'Programado' }
            }),
            // Conceptos emitidos este mes
            prisma.conceptoAptitud.count({
                where: {
                    fechaEmision: { gte: startOfMonth },
                    estado: 'Emitido'
                }
            }),
            // Conceptos emitidos mes anterior
            prisma.conceptoAptitud.count({
                where: {
                    fechaEmision: { gte: startOfLastMonth, lte: endOfLastMonth },
                    estado: 'Emitido'
                }
            }),
            // Admisiones recientes
            prisma.admision.findMany({
                include: {
                    paciente: { select: { nombre: true, apellido: true } },
                    empresa: { select: { razonSocial: true } }
                },
                orderBy: { createdAt: 'desc' },
                take: 5
            }),
            // Próximas citas
            prisma.admisionExamen.findMany({
                where: {
                    fechaProgramada: { gte: today },
                    estado: 'Programado'
                },
                include: {
                    admision: {
                        include: {
                            paciente: { select: { nombre: true, apellido: true } }
                        }
                    },
                    tipoExamen: { select: { nombre: true } }
                },
                orderBy: { fechaProgramada: 'asc' },
                take: 4
            }),
            // Alertas de stock
            prisma.productoInventario.findMany({
                where: {
                    stockActual: { lte: prisma.productoInventario.fields.stockMinimo }
                },
                select: { id: true, nombre: true, stockActual: true, stockMinimo: true },
                take: 5
            }),
            // Total facturado este mes
            prisma.factura.aggregate({
                where: {
                    fechaEmision: { gte: startOfMonth },
                    estado: { not: 'Anulada' }
                },
                _sum: { total: true }
            })
        ])

        // Calcular porcentajes de cambio
        const calcularCambio = (actual: number, anterior: number) => {
            if (anterior === 0) return actual > 0 ? 100 : 0
            return Math.round(((actual - anterior) / anterior) * 100)
        }

        return {
            success: true,
            data: {
                stats: {
                    admisionesHoy,
                    admisionesChange: calcularCambio(admisionesHoy, admisionesAyer),
                    examenesPendientes,
                    conceptosEmitidos: conceptosEmitidosMes,
                    conceptosChange: calcularCambio(conceptosEmitidosMes, conceptosEmitidosMesAnterior),
                    facturacionMes: totalFacturadoMes._sum.total?.toNumber() || 0
                },
                admisionesRecientes: admisionesRecientes.map(a => ({
                    id: a.id,
                    codigo: a.codigo,
                    paciente: `${a.paciente.nombre} ${a.paciente.apellido}`,
                    empresa: a.empresa?.razonSocial || 'Particular',
                    tipo: a.tipoEvaluacion,
                    estado: a.estado,
                    fecha: a.fechaAdmision.toISOString().split('T')[0]
                })),
                proximasCitas: proximasCitas.map(c => ({
                    id: c.id,
                    paciente: `${c.admision.paciente.nombre} ${c.admision.paciente.apellido}`,
                    examen: c.tipoExamen.nombre,
                    fecha: c.fechaProgramada,
                    hora: c.horaInicio?.toISOString().split('T')[1]?.slice(0, 5) || '08:00'
                })),
                alertas: alertasStock.length > 0 ? [
                    {
                        id: 1,
                        titulo: `Stock bajo de ${alertasStock.length} productos`,
                        descripcion: alertasStock.map(p => p.nombre).join(', '),
                        tipo: 'warning'
                    }
                ] : []
            }
        }
    } catch (error: any) {
        console.error('Error fetching dashboard stats:', error)
        throw createError({
            statusCode: 500,
            message: 'Error al obtener estadísticas del dashboard'
        })
    }
})
