export default defineEventHandler(async (event) => {
    const body = await readBody(event)

    console.log('[SYSTEM-MOCK] Recibido webhook de Aptitud (n8n no disponible):', JSON.stringify(body, null, 2))

    // Simulamos la respuesta de éxito que daría n8n
    return {
        success: true,
        message: "Informe de aptitud generado exitosamente (MOCK SYSTEM)"
    }
})
