/**
 * Prisma Seed Script - Sistema de Salud Laboral
 * Ejecutar con: npx prisma db seed
 * O directamente: npx ts-node prisma/seed.ts
 */

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Iniciando seed de datos...')

    // ==================== ROLES ====================
    console.log('📋 Creando roles...')
    const roles = await Promise.all([
        prisma.role.upsert({
            where: { nombre: 'Administrador del Sistema' },
            update: {},
            create: {
                nombre: 'Administrador del Sistema',
                descripcion: 'Acceso completo a todas las funcionalidades',
                permisos: { all: true }
            }
        }),
        prisma.role.upsert({
            where: { nombre: 'Médico Ocupacional' },
            update: {},
            create: {
                nombre: 'Médico Ocupacional',
                descripcion: 'Acceso a historia clínica, exámenes y conceptos de aptitud',
                permisos: { historia_clinica: true, examenes: true, conceptos: true }
            }
        }),
        prisma.role.upsert({
            where: { nombre: 'Personal de Admisiones' },
            update: {},
            create: {
                nombre: 'Personal de Admisiones',
                descripcion: 'Registro de pacientes, programación de citas, facturación inicial',
                permisos: { admisiones: true, pacientes: true, citas: true }
            }
        }),
        prisma.role.upsert({
            where: { nombre: 'Personal de Laboratorio' },
            update: {},
            create: {
                nombre: 'Personal de Laboratorio',
                descripcion: 'Registro y carga de resultados de exámenes',
                permisos: { laboratorio: true, resultados: true }
            }
        }),
    ])
    console.log(`✅ ${roles.length} roles creados`)

    // ==================== USUARIOS ====================
    console.log('👤 Creando usuarios...')
    const usuarios = await Promise.all([
        prisma.usuario.upsert({
            where: { username: 'admin' },
            update: {},
            create: {
                username: 'admin',
                email: 'admin@clinica.com',
                passwordHash: '$2b$10$examplehash123',
                nombre: 'Administrador',
                apellido: 'Sistema',
                dni: '00000001',
                rolId: roles[0].id,
                activo: true
            }
        }),
        prisma.usuario.upsert({
            where: { username: 'drmartinez' },
            update: {},
            create: {
                username: 'drmartinez',
                email: 'martinez@clinica.com',
                passwordHash: '$2b$10$examplehash456',
                nombre: 'Carlos',
                apellido: 'Martínez',
                dni: '12345678',
                telefono: '999111222',
                rolId: roles[1].id,
                activo: true
            }
        }),
        prisma.usuario.upsert({
            where: { username: 'mgarcia' },
            update: {},
            create: {
                username: 'mgarcia',
                email: 'garcia@clinica.com',
                passwordHash: '$2b$10$examplehash789',
                nombre: 'María',
                apellido: 'García',
                dni: '87654321',
                telefono: '999333444',
                rolId: roles[2].id,
                activo: true
            }
        }),
        prisma.usuario.upsert({
            where: { username: 'jlopez' },
            update: {},
            create: {
                username: 'jlopez',
                email: 'lopez@clinica.com',
                passwordHash: '$2b$10$examplehashabc',
                nombre: 'José',
                apellido: 'López',
                dni: '11223344',
                telefono: '999555666',
                rolId: roles[3].id,
                activo: true
            }
        }),
    ])
    console.log(`✅ ${usuarios.length} usuarios creados`)

    // ==================== EMPRESAS ====================
    console.log('🏢 Creando empresas...')
    const empresas = await Promise.all([
        prisma.empresa.upsert({
            where: { ruc: '20123456789' },
            update: {},
            create: {
                ruc: '20123456789',
                razonSocial: 'Minera ABC S.A.C.',
                direccion: 'Av. Javier Prado 1234, San Isidro',
                telefono: '01-4567890',
                email: 'rrhh@mineraabc.com.pe',
                contactoNombre: 'Pedro Sánchez',
                contactoTelefono: '999777888',
                activo: true
            }
        }),
        prisma.empresa.upsert({
            where: { ruc: '20987654321' },
            update: {},
            create: {
                ruc: '20987654321',
                razonSocial: 'Construcciones XYZ S.A.',
                direccion: 'Calle Las Begonias 456, Miraflores',
                telefono: '01-3456789',
                email: 'contacto@construccionesxyz.com',
                contactoNombre: 'Luis Torres',
                contactoTelefono: '999888999',
                activo: true
            }
        }),
        prisma.empresa.upsert({
            where: { ruc: '20111222333' },
            update: {},
            create: {
                ruc: '20111222333',
                razonSocial: 'Transportes Lima E.I.R.L.',
                direccion: 'Av. Argentina 789, Callao',
                telefono: '01-2345678',
                email: 'operaciones@transporteslima.pe',
                contactoNombre: 'Ana Quispe',
                contactoTelefono: '999666777',
                activo: true
            }
        }),
        prisma.empresa.upsert({
            where: { ruc: '20444555666' },
            update: {},
            create: {
                ruc: '20444555666',
                razonSocial: 'Industrias del Pacífico S.A.C.',
                direccion: 'Av. Nestor Gambetta 1500, Callao',
                telefono: '01-5678901',
                email: 'seguridad@industriaspacifico.com',
                contactoNombre: 'Roberto Díaz',
                contactoTelefono: '999444555',
                activo: true
            }
        }),
    ])
    console.log(`✅ ${empresas.length} empresas creadas`)

    // ==================== TIPOS DE EXAMEN ====================
    console.log('🔬 Creando tipos de examen...')
    const tiposExamen = await Promise.all([
        prisma.tipoExamen.upsert({
            where: { codigo: 'EXM-001' },
            update: {},
            create: { codigo: 'EXM-001', nombre: 'Examen Médico Ocupacional', descripcion: 'Evaluación médica completa', categoria: 'General', precio: 80.00, duracionMinutos: 30, requiereAyuno: false }
        }),
        prisma.tipoExamen.upsert({
            where: { codigo: 'OPT-001' },
            update: {},
            create: { codigo: 'OPT-001', nombre: 'Optometría', descripcion: 'Evaluación de agudeza visual', categoria: 'Optometría', precio: 25.00, duracionMinutos: 15, requiereAyuno: false }
        }),
        prisma.tipoExamen.upsert({
            where: { codigo: 'AUD-001' },
            update: {},
            create: { codigo: 'AUD-001', nombre: 'Audiometría', descripcion: 'Evaluación de capacidad auditiva', categoria: 'Audiometría', precio: 35.00, duracionMinutos: 20, requiereAyuno: false }
        }),
        prisma.tipoExamen.upsert({
            where: { codigo: 'PSI-001' },
            update: {},
            create: { codigo: 'PSI-001', nombre: 'Evaluación Psicológica', descripcion: 'Test psicológico ocupacional', categoria: 'Psicología', precio: 50.00, duracionMinutos: 45, requiereAyuno: false }
        }),
        prisma.tipoExamen.upsert({
            where: { codigo: 'LAB-001' },
            update: {},
            create: { codigo: 'LAB-001', nombre: 'Hemograma Completo', descripcion: 'Análisis de sangre completo', categoria: 'Laboratorio', precio: 25.00, duracionMinutos: 10, requiereAyuno: true }
        }),
        prisma.tipoExamen.upsert({
            where: { codigo: 'LAB-002' },
            update: {},
            create: { codigo: 'LAB-002', nombre: 'Glucosa en Ayunas', descripcion: 'Medición de glucosa sanguínea', categoria: 'Laboratorio', precio: 15.00, duracionMinutos: 5, requiereAyuno: true }
        }),
        prisma.tipoExamen.upsert({
            where: { codigo: 'LAB-003' },
            update: {},
            create: { codigo: 'LAB-003', nombre: 'Perfil Lipídico', descripcion: 'Colesterol y triglicéridos', categoria: 'Laboratorio', precio: 35.00, duracionMinutos: 10, requiereAyuno: true }
        }),
        prisma.tipoExamen.upsert({
            where: { codigo: 'LAB-004' },
            update: {},
            create: { codigo: 'LAB-004', nombre: 'Examen de Orina', descripcion: 'Uroanálisis completo', categoria: 'Laboratorio', precio: 15.00, duracionMinutos: 10, requiereAyuno: false }
        }),
        prisma.tipoExamen.upsert({
            where: { codigo: 'LAB-005' },
            update: {},
            create: { codigo: 'LAB-005', nombre: 'Test de Drogas', descripcion: 'Detección de sustancias', categoria: 'Laboratorio', precio: 45.00, duracionMinutos: 15, requiereAyuno: false }
        }),
        prisma.tipoExamen.upsert({
            where: { codigo: 'RX-001' },
            update: {},
            create: { codigo: 'RX-001', nombre: 'Radiografía de Tórax', descripcion: 'Rayos X de pulmones', categoria: 'Imagenología', precio: 40.00, duracionMinutos: 15, requiereAyuno: false }
        }),
        prisma.tipoExamen.upsert({
            where: { codigo: 'ECG-001' },
            update: {},
            create: { codigo: 'ECG-001', nombre: 'Electrocardiograma', descripcion: 'Evaluación cardiaca', categoria: 'Cardiología', precio: 30.00, duracionMinutos: 15, requiereAyuno: false }
        }),
        prisma.tipoExamen.upsert({
            where: { codigo: 'ESP-001' },
            update: {},
            create: { codigo: 'ESP-001', nombre: 'Espirometría', descripcion: 'Función pulmonar', categoria: 'Neumología', precio: 35.00, duracionMinutos: 20, requiereAyuno: false }
        }),
    ])
    console.log(`✅ ${tiposExamen.length} tipos de examen creados`)

    // ==================== PACIENTES ====================
    console.log('👥 Creando pacientes...')
    const pacientes = await Promise.all([
        prisma.paciente.upsert({
            where: { dni: '45678912' },
            update: {},
            create: { dni: '45678912', nombre: 'Juan', apellido: 'Pérez García', fechaNacimiento: new Date('1990-05-15'), sexo: 'M', telefono: '999123456', email: 'juan.perez@gmail.com', direccion: 'Av. Arequipa 1234, Lince', empresaId: empresas[0].id, cargo: 'Operador de Maquinaria', area: 'Operaciones' }
        }),
        prisma.paciente.upsert({
            where: { dni: '78912345' },
            update: {},
            create: { dni: '78912345', nombre: 'María', apellido: 'López Ruiz', fechaNacimiento: new Date('1985-08-22'), sexo: 'F', telefono: '999234567', email: 'maria.lopez@gmail.com', direccion: 'Jr. Cusco 567, Breña', empresaId: empresas[1].id, cargo: 'Ingeniera Civil', area: 'Proyectos' }
        }),
        prisma.paciente.upsert({
            where: { dni: '12378945' },
            update: {},
            create: { dni: '12378945', nombre: 'Carlos', apellido: 'Rodríguez Mendoza', fechaNacimiento: new Date('1988-03-10'), sexo: 'M', telefono: '999345678', email: 'carlos.rodriguez@hotmail.com', direccion: 'Calle Los Olivos 890, SMP', empresaId: empresas[2].id, cargo: 'Conductor', area: 'Transporte' }
        }),
        prisma.paciente.upsert({
            where: { dni: '65432178' },
            update: {},
            create: { dni: '65432178', nombre: 'Ana', apellido: 'Martínez Soto', fechaNacimiento: new Date('1992-11-28'), sexo: 'F', telefono: '999456789', email: 'ana.martinez@outlook.com', direccion: 'Av. Brasil 2345, Pueblo Libre', empresaId: empresas[0].id, cargo: 'Supervisora', area: 'Seguridad' }
        }),
        prisma.paciente.upsert({
            where: { dni: '98765432' },
            update: {},
            create: { dni: '98765432', nombre: 'Pedro', apellido: 'García Torres', fechaNacimiento: new Date('1980-07-05'), sexo: 'M', telefono: '999567890', email: 'pedro.garcia@gmail.com', direccion: 'Jr. Huancayo 456, La Victoria', empresaId: empresas[3].id, cargo: 'Técnico', area: 'Mantenimiento' }
        }),
        prisma.paciente.upsert({
            where: { dni: '32165498' },
            update: {},
            create: { dni: '32165498', nombre: 'Lucía', apellido: 'Fernández Díaz', fechaNacimiento: new Date('1995-02-18'), sexo: 'F', telefono: '999678901', email: 'lucia.fernandez@gmail.com', direccion: 'Av. Universitaria 789, Los Olivos', empresaId: empresas[1].id, cargo: 'Asistente', area: 'Administración' }
        }),
        prisma.paciente.upsert({
            where: { dni: '74185296' },
            update: {},
            create: { dni: '74185296', nombre: 'Roberto', apellido: 'Sánchez Vargas', fechaNacimiento: new Date('1987-09-12'), sexo: 'M', telefono: '999789012', email: 'roberto.sanchez@hotmail.com', direccion: 'Calle Lima 321, Surco', empresaId: empresas[2].id, cargo: 'Jefe de Flota', area: 'Logística' }
        }),
        prisma.paciente.upsert({
            where: { dni: '85296374' },
            update: {},
            create: { dni: '85296374', nombre: 'Carmen', apellido: 'Quispe Chávez', fechaNacimiento: new Date('1991-04-25'), sexo: 'F', telefono: '999890123', email: 'carmen.quispe@gmail.com', direccion: 'Jr. Puno 654, Jesús María', empresaId: empresas[3].id, cargo: 'Operadora', area: 'Producción' }
        }),
    ])
    console.log(`✅ ${pacientes.length} pacientes creados`)

    // ==================== ADMISIONES ====================
    console.log('📝 Creando admisiones...')
    const hoy = new Date()
    const ayer = new Date(hoy); ayer.setDate(ayer.getDate() - 1)
    const hace2dias = new Date(hoy); hace2dias.setDate(hace2dias.getDate() - 2)
    const manana = new Date(hoy); manana.setDate(manana.getDate() + 1)

    const admisiones = await Promise.all([
        prisma.admision.upsert({
            where: { codigo: 'ADM-2024-00001' },
            update: {},
            create: {
                codigo: 'ADM-2024-00001', pacienteId: pacientes[0].id, empresaId: empresas[0].id, usuarioRegistroId: usuarios[2].id,
                tipoEvaluacion: 'Pre-empleo', fechaAdmision: hoy, motivo: 'Ingreso a planilla', estado: 'Pendiente',
                subtotal: 140.00, igv: 25.20, total: 165.20
            }
        }),
        prisma.admision.upsert({
            where: { codigo: 'ADM-2024-00002' },
            update: {},
            create: {
                codigo: 'ADM-2024-00002', pacienteId: pacientes[1].id, empresaId: empresas[1].id, usuarioRegistroId: usuarios[2].id,
                tipoEvaluacion: 'Periódico', fechaAdmision: hoy, motivo: 'Examen anual', estado: 'En Proceso',
                subtotal: 195.00, igv: 35.10, total: 230.10
            }
        }),
        prisma.admision.upsert({
            where: { codigo: 'ADM-2024-00003' },
            update: {},
            create: {
                codigo: 'ADM-2024-00003', pacienteId: pacientes[2].id, empresaId: empresas[2].id, usuarioRegistroId: usuarios[2].id,
                tipoEvaluacion: 'Pre-empleo', fechaAdmision: ayer, motivo: 'Nuevo conductor', estado: 'Completado',
                subtotal: 180.00, igv: 32.40, total: 212.40
            }
        }),
        prisma.admision.upsert({
            where: { codigo: 'ADM-2024-00004' },
            update: {},
            create: {
                codigo: 'ADM-2024-00004', pacienteId: pacientes[3].id, empresaId: empresas[0].id, usuarioRegistroId: usuarios[2].id,
                tipoEvaluacion: 'Retiro', fechaAdmision: hace2dias, motivo: 'Fin de contrato', estado: 'Completado',
                subtotal: 80.00, igv: 14.40, total: 94.40
            }
        }),
        prisma.admision.upsert({
            where: { codigo: 'ADM-2024-00005' },
            update: {},
            create: {
                codigo: 'ADM-2024-00005', pacienteId: pacientes[4].id, empresaId: empresas[3].id, usuarioRegistroId: usuarios[2].id,
                tipoEvaluacion: 'Periódico', fechaAdmision: manana, motivo: 'Control anual', estado: 'Pendiente',
                subtotal: 210.00, igv: 37.80, total: 247.80
            }
        }),
    ])
    console.log(`✅ ${admisiones.length} admisiones creadas`)

    // ==================== ADMISION EXAMENES ====================
    console.log('📋 Creando exámenes por admisión...')
    const admisionExamenes = await Promise.all([
        // Admisión 1
        prisma.admisionExamen.create({ data: { admisionId: admisiones[0].id, tipoExamenId: tiposExamen[0].id, fechaProgramada: hoy, estado: 'Programado' } }),
        prisma.admisionExamen.create({ data: { admisionId: admisiones[0].id, tipoExamenId: tiposExamen[1].id, fechaProgramada: hoy, estado: 'Programado' } }),
        prisma.admisionExamen.create({ data: { admisionId: admisiones[0].id, tipoExamenId: tiposExamen[4].id, fechaProgramada: hoy, estado: 'Programado' } }),
        // Admisión 2
        prisma.admisionExamen.create({ data: { admisionId: admisiones[1].id, tipoExamenId: tiposExamen[0].id, fechaProgramada: hoy, estado: 'En Proceso' } }),
        prisma.admisionExamen.create({ data: { admisionId: admisiones[1].id, tipoExamenId: tiposExamen[2].id, fechaProgramada: hoy, estado: 'Completado' } }),
        prisma.admisionExamen.create({ data: { admisionId: admisiones[1].id, tipoExamenId: tiposExamen[6].id, fechaProgramada: hoy, estado: 'Programado' } }),
        // Admisión 3
        prisma.admisionExamen.create({ data: { admisionId: admisiones[2].id, tipoExamenId: tiposExamen[0].id, fechaProgramada: ayer, estado: 'Completado' } }),
        prisma.admisionExamen.create({ data: { admisionId: admisiones[2].id, tipoExamenId: tiposExamen[8].id, fechaProgramada: ayer, estado: 'Completado' } }),
    ])
    console.log(`✅ ${admisionExamenes.length} exámenes de admisión creados`)

    // ==================== FACTURAS ====================
    console.log('💰 Creando facturas...')
    const facturas = await Promise.all([
        prisma.factura.upsert({
            where: { numeroFactura: 'F001-00125' },
            update: {},
            create: {
                numeroFactura: 'F001-00125', tipoComprobante: 'Factura', admisionId: admisiones[0].id, empresaId: empresas[0].id, pacienteId: pacientes[0].id,
                clienteTipoDocumento: 'RUC', clienteNumeroDocumento: '20123456789', clienteNombre: 'Minera ABC S.A.C.', clienteDireccion: 'Av. Javier Prado 1234',
                subtotal: 140.00, igv: 25.20, total: 165.20, fechaEmision: hoy, fechaVencimiento: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), estado: 'Pendiente'
            }
        }),
        prisma.factura.upsert({
            where: { numeroFactura: 'F001-00124' },
            update: {},
            create: {
                numeroFactura: 'F001-00124', tipoComprobante: 'Factura', admisionId: admisiones[1].id, empresaId: empresas[1].id, pacienteId: pacientes[1].id,
                clienteTipoDocumento: 'RUC', clienteNumeroDocumento: '20987654321', clienteNombre: 'Construcciones XYZ S.A.', clienteDireccion: 'Calle Las Begonias 456',
                subtotal: 195.00, igv: 35.10, total: 230.10, fechaEmision: ayer, fechaVencimiento: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000), estado: 'Pagada'
            }
        }),
        prisma.factura.upsert({
            where: { numeroFactura: 'B001-00089' },
            update: {},
            create: {
                numeroFactura: 'B001-00089', tipoComprobante: 'Boleta', pacienteId: pacientes[2].id,
                clienteTipoDocumento: 'DNI', clienteNumeroDocumento: '12378945', clienteNombre: 'Carlos Rodríguez Mendoza',
                subtotal: 180.00, igv: 32.40, total: 212.40, fechaEmision: hace2dias, fechaVencimiento: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), estado: 'Pagada'
            }
        }),
        prisma.factura.upsert({
            where: { numeroFactura: 'F001-00123' },
            update: {},
            create: {
                numeroFactura: 'F001-00123', tipoComprobante: 'Factura', empresaId: empresas[2].id, pacienteId: pacientes[6].id,
                clienteTipoDocumento: 'RUC', clienteNumeroDocumento: '20111222333', clienteNombre: 'Transportes Lima E.I.R.L.',
                subtotal: 2711.86, igv: 488.14, total: 3200.00, fechaEmision: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
                fechaVencimiento: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), estado: 'Vencida'
            }
        }),
    ])
    console.log(`✅ ${facturas.length} facturas creadas`)

    // ==================== CATEGORÍAS INVENTARIO ====================
    console.log('📦 Creando categorías de inventario...')
    const categorias = await Promise.all([
        prisma.categoriaInventario.create({ data: { nombre: 'Medicamentos', descripcion: 'Fármacos y medicinas' } }),
        prisma.categoriaInventario.create({ data: { nombre: 'Material de Laboratorio', descripcion: 'Reactivos, tubos, jeringas' } }),
        prisma.categoriaInventario.create({ data: { nombre: 'Material de Oficina', descripcion: 'Papelería y suministros' } }),
        prisma.categoriaInventario.create({ data: { nombre: 'Equipos Médicos', descripcion: 'Equipos y dispositivos médicos' } }),
    ])
    console.log(`✅ ${categorias.length} categorías creadas`)

    // ==================== PRODUCTOS INVENTARIO ====================
    console.log('📦 Creando productos de inventario...')
    const productos = await Promise.all([
        prisma.productoInventario.create({ data: { categoriaId: categorias[1].id, codigo: 'TUBO-VAC-001', nombre: 'Tubo Vacutainer Tapa Roja', descripcion: '5ml para bioquímica', unidadMedida: 'Unidad', stockMinimo: 100, stockActual: 250, precioUnitario: 0.80 } }),
        prisma.productoInventario.create({ data: { categoriaId: categorias[1].id, codigo: 'TUBO-VAC-002', nombre: 'Tubo Vacutainer Tapa Lila', descripcion: '3ml con EDTA para hematología', unidadMedida: 'Unidad', stockMinimo: 100, stockActual: 45, precioUnitario: 0.90 } }),
        prisma.productoInventario.create({ data: { categoriaId: categorias[1].id, codigo: 'AGUJA-VAC-001', nombre: 'Aguja Vacutainer 21G', descripcion: 'Aguja desechable', unidadMedida: 'Unidad', stockMinimo: 200, stockActual: 180, precioUnitario: 0.35 } }),
        prisma.productoInventario.create({ data: { categoriaId: categorias[0].id, codigo: 'MED-PARAC-500', nombre: 'Paracetamol 500mg', descripcion: 'Tabletas x 100', unidadMedida: 'Caja', stockMinimo: 10, stockActual: 25, precioUnitario: 8.50 } }),
        prisma.productoInventario.create({ data: { categoriaId: categorias[1].id, codigo: 'REACT-GLU-001', nombre: 'Reactivo de Glucosa', descripcion: 'Kit 100 pruebas', unidadMedida: 'Kit', stockMinimo: 5, stockActual: 3, precioUnitario: 85.00, fechaVencimiento: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) } }),
    ])
    console.log(`✅ ${productos.length} productos creados`)

    console.log('\n🎉 Seed completado exitosamente!')
    console.log('📊 Resumen:')
    console.log(`   - Roles: ${roles.length}`)
    console.log(`   - Usuarios: ${usuarios.length}`)
    console.log(`   - Empresas: ${empresas.length}`)
    console.log(`   - Tipos de Examen: ${tiposExamen.length}`)
    console.log(`   - Pacientes: ${pacientes.length}`)
    console.log(`   - Admisiones: ${admisiones.length}`)
    console.log(`   - Facturas: ${facturas.length}`)
    console.log(`   - Productos: ${productos.length}`)
}

main()
    .catch((e) => {
        console.error('❌ Error en seed:', e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
