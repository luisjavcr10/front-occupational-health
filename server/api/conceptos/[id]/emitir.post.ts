// API: Emitir concepto de aptitud (llama al webhook de n8n)

defineRouteMeta({
    openAPI: {
        tags: ['Conceptos de Aptitud'],
        summary: 'Emitir concepto de aptitud',
        description: 'Emite un concepto de aptitud generando el PDF y enviando notificaciones a través del webhook de n8n.',
        parameters: [
            { name: 'id', in: 'path', required: true, schema: { type: 'integer' }, description: 'ID del concepto a emitir' }
        ],
        responses: {
            200: { description: 'Concepto emitido exitosamente, PDF generado' },
            400: { description: 'ID de concepto requerido' },
            500: { description: 'Error al emitir el concepto (verificar n8n)' }
        }
    }
})

export default defineEventHandler(async (event) => {

    const conceptoId = getRouterParam(event, 'id')
    const config = useRuntimeConfig()

    if (!conceptoId) {
        throw createError({
            statusCode: 400,
            message: 'ID de concepto requerido'
        })
    }

    try {
        // Llamar al webhook de n8n para generar el PDF y notificar
        const n8nResponse = await $fetch(config.n8nWebhookAptitud, {
            method: 'POST',
            body: {
                concepto_id: parseInt(conceptoId)
            }
        })

        return n8nResponse
    } catch (error: any) {
        console.error('Error emitiendo concepto via n8n:', error)
        throw createError({
            statusCode: 500,
            message: 'Error al emitir el concepto. Verifique que n8n esté ejecutándose.'
        })
    }
})
