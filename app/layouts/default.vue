<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Sidebar -->
    <aside
      class="fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out lg:translate-x-0"
      :class="{
        '-translate-x-full': !sidebarOpen,
        'translate-x-0': sidebarOpen,
      }"
    >
      <!-- Logo -->
      <div class="flex items-center gap-3 px-6 py-5 border-b border-gray-100">
        <div
          class="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center"
        >
          <svg
            class="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </div>
        <div>
          <h1 class="font-bold text-gray-900">Salud Laboral</h1>
          <p class="text-xs text-gray-500">Ley N° 29783</p>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="px-4 py-6 space-y-1 overflow-y-auto h-[calc(100vh-180px)]">
        <NuxtLink
          v-for="item in navigationItems"
          :key="item.path"
          :to="item.path"
          class="sidebar-link"
          :class="{ 'sidebar-link-active': isActive(item.path) }"
        >
          <component :is="item.icon" class="w-5 h-5" />
          <span>{{ item.name }}</span>
        </NuxtLink>
      </nav>

      <!-- User info -->
      <div
        class="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100 bg-white"
      >
        <div class="flex items-center gap-3">
          <div
            class="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center"
          >
            <span class="text-sm font-medium text-gray-600">AD</span>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-gray-900 truncate">
              Administrador
            </p>
            <p class="text-xs text-gray-500 truncate">admin@clinica.com</p>
          </div>
          <button
            class="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
          </button>
        </div>
      </div>
    </aside>

    <!-- Mobile sidebar backdrop -->
    <div
      v-if="sidebarOpen"
      class="fixed inset-0 z-40 bg-gray-600 bg-opacity-50 lg:hidden"
      @click="sidebarOpen = false"
    ></div>

    <!-- Main content -->
    <div class="lg:pl-64">
      <!-- Top navbar -->
      <header class="sticky top-0 z-30 bg-white border-b border-gray-200">
        <div class="flex items-center justify-between px-4 py-3 lg:px-6">
          <!-- Mobile menu button -->
          <button
            @click="sidebarOpen = true"
            class="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          >
            <svg
              class="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          <!-- Search -->
          <div class="hidden md:flex flex-1 max-w-md">
            <div class="relative w-full">
              <input
                type="text"
                placeholder="Buscar pacientes, admisiones..."
                class="input pl-10"
              />
              <svg
                class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          <!-- Right side -->
          <div class="flex items-center gap-3">
            <!-- Notifications -->
            <button
              class="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              <svg
                class="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
              <span
                class="absolute top-1 right-1 w-2 h-2 bg-danger-500 rounded-full"
              ></span>
            </button>

            <!-- Date -->
            <div class="hidden sm:block text-sm text-gray-600">
              {{ currentDate }}
            </div>
          </div>
        </div>
      </header>

      <!-- Page content -->
      <main class="p-4 lg:p-6">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const sidebarOpen = ref(false);

// Navegación principal
const navigationItems = [
  { name: "Dashboard", path: "/", icon: resolveComponent("IconDashboard") },
  {
    name: "Admisiones",
    path: "/admisiones",
    icon: resolveComponent("IconUsers"),
  },
  {
    name: "Historia Clínica",
    path: "/historia-clinica",
    icon: resolveComponent("IconClipboard"),
  },
  {
    name: "Laboratorio",
    path: "/laboratorio",
    icon: resolveComponent("IconBeaker"),
  },
  {
    name: "Conceptos de Aptitud",
    path: "/conceptos",
    icon: resolveComponent("IconDocument"),
  },
  {
    name: "Facturación",
    path: "/facturacion",
    icon: resolveComponent("IconCash"),
  },
  {
    name: "Inventario",
    path: "/inventario",
    icon: resolveComponent("IconBox"),
  },
  { name: "Informes", path: "/informes", icon: resolveComponent("IconChart") },
  {
    name: "Configuración",
    path: "/configuracion",
    icon: resolveComponent("IconCog"),
  },
];

// Verificar ruta activa
const isActive = (path: string) => {
  if (path === "/") {
    return route.path === "/";
  }
  return route.path.startsWith(path);
};

// Fecha actual
const currentDate = computed(() => {
  return new Date().toLocaleDateString("es-PE", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
});

// Cerrar sidebar en cambio de ruta (mobile)
watch(
  () => route.path,
  () => {
    sidebarOpen.value = false;
  }
);
</script>
