# 🏥 Sistema Inteligente de Salud Laboral

Sistema integral para la gestión de salud ocupacional desarrollado con arquitectura moderna, cumpliendo con la **Ley N° 29783** de Seguridad y Salud en el Trabajo de Perú.

---

## 📋 Tabla de Contenidos

1. [Resumen Ejecutivo](#1-resumen-ejecutivo)
2. [Arquitectura del Sistema](#2-arquitectura-del-sistema)
3. [Tecnologías Utilizadas](#3-tecnologías-utilizadas)
4. [Estructura del Proyecto](#4-estructura-del-proyecto)
5. [Módulos del Sistema - Interfaz de Usuario](#5-módulos-del-sistema---interfaz-de-usuario)
6. [Documentación de la API (Scalar)](#6-documentación-de-la-api-scalar)
7. [Explicación de Flujos n8n](#7-explicación-de-flujos-n8n)
8. [Instalación y Configuración](#8-instalación-y-configuración)
9. [Comandos Útiles](#9-comandos-útiles)

---

## 1. Resumen Ejecutivo

### 🎯 Objetivo del Sistema

El **Sistema Inteligente de Salud Laboral** es una plataforma web completa diseñada para clínicas y hospitales que brindan servicios de salud ocupacional. El sistema automatiza y optimiza los procesos de:

- ✅ Admisión y registro de trabajadores
- ✅ Gestión de historia clínica ocupacional
- ✅ Control de exámenes de laboratorio
- ✅ Emisión de conceptos de aptitud laboral
- ✅ Facturación electrónica (SUNAT)
- ✅ Control de inventario médico

### 📊 Beneficios Principales

| Beneficio              | Descripción                       |
| ---------------------- | --------------------------------- |
| **Cumplimiento Legal** | Alineado con Ley N° 29783 de SST  |
| **Automatización**     | Workflows inteligentes con n8n    |
| **Trazabilidad**       | Registro completo de auditoría    |
| **Notificaciones**     | Alertas automáticas por email     |
| **Documentos PDF**     | Generación automática de informes |

### 👥 Usuarios del Sistema

- **Administrador**: Acceso completo al sistema
- **Médico Ocupacional**: Historia clínica, exámenes, conceptos de aptitud
- **Personal de Admisiones**: Registro de pacientes, programación de citas
- **Personal de Laboratorio**: Gestión de muestras y resultados
- **Paciente/Trabajador**: Portal para visualización de citas y resultados

---

## 2. Arquitectura del Sistema

### 🏗️ Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENTE (Browser)                           │
│                    Nuxt 4+ / Vue 3 / Tailwind CSS                   │
└─────────────────────────────────────────────────────────────────────┘
                                   │
                                   ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        SERVIDOR (Nitro)                              │
│                     API REST + Server Routes                         │
│                                                                      │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                  │
│  │  /api/      │  │  /api/      │  │  /api/      │                  │
│  │ admisiones  │  │  pacientes  │  │  conceptos  │  ...             │
│  └─────────────┘  └─────────────┘  └─────────────┘                  │
└─────────────────────────────────────────────────────────────────────┘
           │                                      │
           ▼                                      ▼
┌─────────────────────┐               ┌─────────────────────┐
│     PRISMA ORM      │               │    n8n WORKFLOWS    │
│   (Data Access)     │               │   (Automatización)  │
└─────────────────────┘               └─────────────────────┘
           │                                      │
           ▼                                      ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        POSTGRESQL DATABASE                           │
│              22+ tablas | Triggers | Vistas | Índices               │
└─────────────────────────────────────────────────────────────────────┘
```

### 🔄 Flujo de Datos

1. **Usuario** interactúa con la interfaz Vue/Nuxt
2. **API REST** procesa las peticiones en el servidor Nitro
3. **Prisma ORM** maneja las operaciones con la base de datos
4. **n8n Webhooks** ejecutan automatizaciones cuando corresponde
5. **PostgreSQL** almacena y gestiona todos los datos

---

## 3. Tecnologías Utilizadas

### 🖥️ Frontend

| Tecnología       | Versión | Descripción                 |
| ---------------- | ------- | --------------------------- |
| **Nuxt**         | 4.2.2+  | Framework fullstack Vue.js  |
| **Vue.js**       | 3.5+    | Framework reactivo de UI    |
| **Vue Router**   | 4.6+    | Enrutamiento SPA            |
| **Tailwind CSS** | 4.1+    | Framework de CSS utilitario |
| **TypeScript**   | Strict  | Tipado estático             |

### ⚙️ Backend

| Tecnología | Versión | Descripción                  |
| ---------- | ------- | ---------------------------- |
| **Nitro**  | Latest  | Motor de servidor de Nuxt    |
| **Prisma** | 6.19+   | ORM moderno para Node.js     |
| **n8n**    | Latest  | Plataforma de automatización |

### 🗄️ Base de Datos

| Tecnología     | Versión   | Descripción                         |
| -------------- | --------- | ----------------------------------- |
| **PostgreSQL** | 14+       | Sistema de gestión de BD relacional |
| **uuid-ossp**  | Extension | Generación de UUIDs                 |

### 🔄 Automatización (n8n)

| Componente        | Descripción                          |
| ----------------- | ------------------------------------ |
| **Webhooks**      | Triggers HTTP para iniciar workflows |
| **Postgres Node** | Operaciones CRUD en base de datos    |
| **Code Node**     | Lógica personalizada JavaScript      |
| **Email Node**    | Envío de notificaciones              |
| **HTTP Request**  | Integración con servicios externos   |

---

## 4. Estructura del Proyecto

```
integrador/
├── 📁 backend/                          # Workflows de n8n
│   ├── README.md                        # Documentación de workflows
│   ├── workflow-admision.json           # Flujo de admisión completo
│   └── workflow-aptitud.json            # Flujo de concepto de aptitud
│
├── 📁 database/                         # Esquema de base de datos
│   └── schema.sql                       # Script completo PostgreSQL (757 líneas)
│
├── 📁 frontend/                         # Aplicación Nuxt.js
│   ├── 📁 app/                          # Configuración de la aplicación
│   ├── 📁 assets/
│   │   └── 📁 css/
│   │       └── main.css                 # Estilos globales Tailwind
│   │
│   ├── 📁 components/                   # Componentes Vue reutilizables
│   │   ├── IconDashboard.vue
│   │   ├── IconUsers.vue
│   │   ├── IconClipboard.vue
│   │   └── ...
│   │
│   ├── 📁 layouts/
│   │   └── default.vue                  # Layout principal con sidebar
│   │
│   ├── 📁 pages/                        # Páginas de la aplicación
│   │   ├── index.vue                    # Dashboard principal
│   │   ├── admisiones.vue               # Módulo de admisiones
│   │   ├── historia-clinica.vue         # Historia clínica
│   │   ├── laboratorio.vue              # Gestión de laboratorio
│   │   ├── conceptos.vue                # Conceptos de aptitud
│   │   ├── facturacion.vue              # Facturación
│   │   ├── inventario.vue               # Control de inventario
│   │   ├── informes.vue                 # Reportes
│   │   └── configuracion.vue            # Configuración del sistema
│   │
│   ├── 📁 prisma/
│   │   └── schema.prisma                # Esquema ORM de Prisma
│   │
│   ├── 📁 server/
│   │   ├── 📁 api/                      # API REST endpoints
│   │   │   ├── 📁 admisiones/           # CRUD admisiones
│   │   │   ├── 📁 conceptos/            # CRUD conceptos de aptitud
│   │   │   ├── 📁 dashboard/            # Estadísticas
│   │   │   ├── 📁 empresas/             # CRUD empresas
│   │   │   ├── 📁 historia-clinica/     # Historia clínica
│   │   │   ├── 📁 pacientes/            # CRUD pacientes
│   │   │   └── 📁 tipos-examen/         # Catálogo de exámenes
│   │   └── 📁 utils/                    # Utilidades del servidor
│   │
│   ├── 📁 types/
│   │   └── index.ts                     # Definiciones TypeScript
│   │
│   ├── .env                             # Variables de entorno
│   ├── .env.example                     # Plantilla de variables
│   ├── nuxt.config.ts                   # Configuración de Nuxt
│   ├── package.json                     # Dependencias
│   ├── tailwind.config.js               # Configuración Tailwind
│   └── tsconfig.json                    # Configuración TypeScript
│
└── requerimientos.md                     # Documento de requerimientos
```

---

## 5. Módulos del Sistema - Interfaz de Usuario

### 📊 Dashboard

Panel principal que muestra estadísticas en tiempo real:

- Admisiones del día
- Exámenes pendientes
- Conceptos por emitir
- Indicadores financieros
- Alertas de inventario

### 👤 Admisiones

Gestión del proceso de admisión de trabajadores:

| Funcionalidad | Descripción                                  |
| ------------- | -------------------------------------------- |
| Registro      | Alta de nuevos pacientes/trabajadores        |
| Programación  | Asignación de citas y exámenes               |
| Búsqueda      | Por DNI, nombre o empresa                    |
| Estados       | Pendiente, En Proceso, Completado, Cancelado |

### 📋 Historia Clínica

Gestión completa del expediente médico:

- Antecedentes personales y familiares
- Antecedentes laborales
- Examen físico (signos vitales, peso, talla, IMC)
- Diagnósticos con código CIE-10
- Adjuntos y documentos

### 🔬 Laboratorio

Control del proceso de muestras:

| Etapa         | Descripción              |
| ------------- | ------------------------ |
| Recepción     | Registro de muestras     |
| Procesamiento | Análisis de laboratorio  |
| Validación    | Revisión por profesional |
| Entrega       | Resultados al paciente   |

### ✅ Conceptos de Aptitud

Emisión de informes de aptitud laboral:

- **Apto**: Sin restricciones
- **No Apto**: No puede desempeñar el puesto
- **Apto con Restricciones**: Condiciones específicas
- **Aplazado**: Requiere evaluación adicional

Generación automática de PDF con firma digital.

### 💰 Facturación

Sistema de facturación electrónica:

- Facturas y boletas
- Integración con SUNAT
- Control de pagos
- Caja diaria

### 📦 Inventario

Gestión de insumos médicos:

- Control de stock
- Alertas de stock bajo
- Alertas de vencimiento
- Movimientos de entrada/salida

### 📈 Informes

Generación de reportes:

- Estadísticas de atenciones
- Reportes por empresa
- Indicadores de calidad
- Exportación a PDF/Excel

### ⚙️ Configuración

Administración del sistema:

- Gestión de usuarios y roles
- Catálogo de exámenes
- Plantillas de documentos
- Parámetros del sistema

---

## 6. Documentación de la API (Scalar)

### 🌐 Acceso a la Documentación

La API cuenta con documentación interactiva generada automáticamente con **OpenAPI/Swagger**.

```
📍 Endpoint de documentación: http://localhost:3000/_scalar
📍 Especificación OpenAPI: http://localhost:3000/_openapi.json
```

> **Nota**: Aquí se añadirán las capturas de pantalla de la documentación Scalar en el documento Word.

### 📚 Endpoints Principales

#### Pacientes

| Método | Endpoint               | Descripción      |
| ------ | ---------------------- | ---------------- |
| `GET`  | `/api/pacientes`       | Listar pacientes |
| `GET`  | `/api/pacientes/[dni]` | Buscar por DNI   |
| `POST` | `/api/pacientes`       | Crear paciente   |

#### Admisiones

| Método | Endpoint          | Descripción                  |
| ------ | ----------------- | ---------------------------- |
| `GET`  | `/api/admisiones` | Listar admisiones            |
| `POST` | `/api/admisiones` | Nueva admisión (trigger n8n) |

#### Empresas

| Método | Endpoint        | Descripción     |
| ------ | --------------- | --------------- |
| `GET`  | `/api/empresas` | Listar empresas |

#### Conceptos de Aptitud

| Método | Endpoint                     | Descripción                   |
| ------ | ---------------------------- | ----------------------------- |
| `GET`  | `/api/conceptos`             | Listar conceptos              |
| `POST` | `/api/conceptos`             | Crear concepto                |
| `POST` | `/api/conceptos/[id]/emitir` | Emitir concepto (trigger n8n) |

#### Historia Clínica

| Método | Endpoint                | Descripción      |
| ------ | ----------------------- | ---------------- |
| `GET`  | `/api/historia-clinica` | Listar historias |

#### Dashboard

| Método | Endpoint               | Descripción            |
| ------ | ---------------------- | ---------------------- |
| `GET`  | `/api/dashboard/stats` | Estadísticas generales |

#### Catálogos

| Método | Endpoint            | Descripción          |
| ------ | ------------------- | -------------------- |
| `GET`  | `/api/tipos-examen` | Catálogo de exámenes |

---

## 7. Explicación de Flujos n8n

### 🔄 Workflow 1: Proceso de Admisión Completo

**Archivo**: `backend/workflow-admision.json`

**Trigger**: `POST /webhook/nueva-admision`

```
┌──────────────────┐
│  Webhook Trigger │
│ (Nueva Admisión) │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐      ┌───────────────────┐
│ Verificar si     │──NO──│ Crear Nuevo       │
│ Paciente Existe  │      │ Paciente (INSERT) │
└────────┬─────────┘      └─────────┬─────────┘
         │ SÍ                       │
         │                          │
         ▼                          ▼
┌──────────────────────────────────────────────┐
│         Preparar Datos de Admisión           │
│   (Generar código, calcular totales, IGV)    │
└────────────────────┬─────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────┐
│            Crear Admisión (INSERT)           │
│          código: ADM-2024-XXXXX              │
└────────────────────┬─────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────┐
│         Crear Factura Preliminar             │
│       número: F001-XXXXX | Estado: Pendiente │
└────────────────────┬─────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────┐
│      📧 Enviar Email de Confirmación         │
│        al paciente con detalles de cita      │
└────────────────────┬─────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────┐
│           ✅ Respuesta Exitosa                │
│      { admision_id, codigo, factura }        │
└──────────────────────────────────────────────┘
```

**Características del flujo**:

- ✅ Verifica si el paciente ya existe por DNI
- ✅ Genera códigos únicos automáticamente
- ✅ Calcula subtotal, IGV (18%) y total
- ✅ Crea factura preliminar automáticamente
- ✅ Envía email de confirmación con indicaciones

---

### 🔄 Workflow 2: Generación de Informe de Aptitud

**Archivo**: `backend/workflow-aptitud.json`

**Trigger**: `POST /webhook/concepto-aptitud-finalizado`

```
┌──────────────────┐
│  Webhook Trigger │
│(Concepto Final.) │
└────────┬─────────┘
         │
         ▼
┌──────────────────────────────────────────────┐
│         Obtener Datos del Concepto           │
└────────────────────┬─────────────────────────┘
         │
         ▼
┌──────────────────────────────────────────────┐
│         Obtener Datos de Admisión            │
└────────────────────┬─────────────────────────┘
         │
         ├────────────────┬────────────────┐
         ▼                ▼                ▼
┌────────────────┐ ┌────────────────┐ ┌────────────────┐
│  Obtener Datos │ │  Obtener Datos │ │  Obtener Datos │
│   Paciente     │ │    Empresa     │ │     Médico     │
└────────┬───────┘ └────────┬───────┘ └────────┬───────┘
         │                  │                  │
         └──────────────────┼──────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────┐
│       Consolidar Datos del Informe           │
│  (formatear fechas, calcular edad, etc.)     │
└────────────────────┬─────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────┐
│         Generar HTML del Informe             │
│   (plantilla profesional con estilos)        │
└────────────────────┬─────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────┐
│          🔄 Convertir HTML a PDF              │
│         (API externa: html2pdf.app)          │
└────────────────────┬─────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────┐
│     Actualizar Estado del Concepto           │
│  estado: "Emitido" | código_verificación     │
└────────────────────┬─────────────────────────┘
                     │
         ┌───────────┴───────────┐
         ▼                       ▼
┌────────────────────┐   ┌────────────────────┐
│ 📧 Notificar al    │   │  ¿Empresa tiene   │
│    Paciente        │   │      email?       │
└────────┬───────────┘   └─────────┬──────────┘
         │                         │ SÍ
         │               ┌─────────▼──────────┐
         │               │ 📧 Notificar a la  │
         │               │     Empresa        │
         │               └─────────┬──────────┘
         │                         │
         └───────────┬─────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────┐
│              ✅ Respuesta Exitosa             │
│   { concepto_id, codigo, resultado, PDF }    │
└──────────────────────────────────────────────┘
```

**Características del flujo**:

- ✅ Recopila información de múltiples tablas
- ✅ Genera informe PDF profesional con estilos
- ✅ Incluye código de verificación único
- ✅ Notifica tanto al paciente como a la empresa
- ✅ Actualiza el estado del concepto a "Emitido"

---

## 8. Instalación y Configuración

### Prerrequisitos

- Node.js 18+
- npm 9+
- PostgreSQL 14+
- n8n (opcional, para automatizaciones)

### Pasos de Instalación

```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>
cd integrador/frontend

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales

# 4. Configurar base de datos
psql -U tu_usuario -d postgres -c "CREATE DATABASE salud_laboral;"
psql -U tu_usuario -d salud_laboral -f ../database/schema.sql

# 5. Generar cliente Prisma
npx prisma generate

# 6. Iniciar servidor de desarrollo
npm run dev
```

### Variables de Entorno

```env
# Base de datos
DATABASE_URL="postgresql://usuario:password@localhost:5432/salud_laboral"

# Webhooks de n8n
N8N_WEBHOOK_ADMISION="http://localhost:5678/webhook/nueva-admision"
N8N_WEBHOOK_APTITUD="http://localhost:5678/webhook/concepto-aptitud-finalizado"

# Seguridad
JWT_SECRET="tu-secreto-jwt-super-seguro"
```

---

## 9. Comandos Útiles

| Comando                  | Descripción                    |
| ------------------------ | ------------------------------ |
| `npm run dev`            | Inicia servidor de desarrollo  |
| `npm run build`          | Compila para producción        |
| `npm run preview`        | Vista previa de producción     |
| `npx prisma generate`    | Genera cliente Prisma          |
| `npx prisma studio`      | Abre Prisma Studio (GUI de BD) |
| `npx prisma db push`     | Sincroniza esquema con BD      |
| `npx prisma migrate dev` | Ejecuta migraciones            |

---

## 📄 Licencia

Este proyecto fue desarrollado para el curso de **Ingeniería de Software II**.

---

<div align="center">

**Sistema Inteligente de Salud Laboral** 🏥

_Cumpliendo con la Ley N° 29783 de Seguridad y Salud en el Trabajo_

</div>
