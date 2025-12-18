export default defineEventHandler(async (event) => {
    const body = await readBody(event)

    console.log('[SYSTEM-MOCK] Recibido webhook de Admisión (n8n no disponible):', JSON.stringify(body, null, 2))

    // Simulamos la respuesta de éxito que daría n8n
    return {
        success: true,
        message: "Admisión registrada exitosamente (MOCK SYSTEM)",
        admision_id: body.id || 999
    }
})
