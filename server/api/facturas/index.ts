// API: Listar facturas
import prisma from '../../utils/prisma'

defineRouteMeta({
    openAPI: {
        tags: ['Facturación'],
        summary: 'Listar facturas',
        description: 'Obtiene la lista de facturas con paginación y filtros',
        parameters: [
            { name: 'page', in: 'query', schema: { type: 'integer', default: 1 }, description: 'Número de página' },
            { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 }, description: 'Cantidad por página' },
            { name: 'estado', in: 'query', schema: { type: 'string', enum: ['Pendiente', 'Pagada', 'Vencida', 'Anulada'] }, description: 'Filtrar por estado' },
            { name: 'tipo', in: 'query', schema: { type: 'string', enum: ['Factura', 'Boleta'] }, description: 'Filtrar por tipo' }
        ],
        responses: {
            200: { description: 'Lista de facturas obtenida exitosamente' },
            500: { description: 'Error del servidor' }
        }
    }
})

export default defineEventHandler(async (event) => {
    const query = getQuery(event)
    const page = parseInt(query.page as string) || 1
    const limit = parseInt(query.limit as string) || 20
    const estado = query.estado as string || ''
    const tipo = query.tipo as string || ''

    try {
        const where: any = {}

        if (estado) {
            where.estado = estado
        }

        if (tipo) {
            where.tipoComprobante = tipo
        }

        const [facturas, total] = await Promise.all([
            prisma.factura.findMany({
                where,
                include: {
                    empresa: { select: { id: true, razonSocial: true, ruc: true } },
                    paciente: { select: { id: true, nombre: true, apellido: true, dni: true } },
                    admision: { select: { id: true, codigo: true } }
                },
                skip: (page - 1) * limit,
                take: limit,
                orderBy: { createdAt: 'desc' }
            }),
            prisma.factura.count({ where })
        ])

        // Calcular estadísticas
        const [facturadoMes, porCobrar, vencidas, cobradoHoy] = await Promise.all([
            prisma.factura.aggregate({
                where: {
                    fechaEmision: {
                        gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
                    }
                },
                _sum: { total: true }
            }),
            prisma.factura.aggregate({
                where: { estado: 'Pendiente' },
                _sum: { total: true }
            }),
            prisma.factura.aggregate({
                where: { estado: 'Vencida' },
                _sum: { total: true }
            }),
            prisma.pago.aggregate({
                where: {
                    fechaPago: {
                        gte: new Date(new Date().setHours(0, 0, 0, 0))
                    }
                },
                _sum: { monto: true }
            })
        ])

        return {
            success: true,
            data: facturas,
            stats: {
                facturadoMes: Number(facturadoMes._sum.total || 0),
                porCobrar: Number(porCobrar._sum.total || 0),
                vencidas: Number(vencidas._sum.total || 0),
                cobradoHoy: Number(cobradoHoy._sum.monto || 0)
            },
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        }
    } catch (error: any) {
        console.error('Error fetching facturas:', error)
        throw createError({
            statusCode: 500,
            message: 'Error al obtener facturas'
        })
    }
})
