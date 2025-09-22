<template>
  <div v-if="auth.isAuthResolved">
    <!-- Desktop Top Bar - Language Switcher -->
    <!-- <div :class="['bg-white', isLayoutPage ? 'hidden lg:block': 'block']">
      <div class="flex justify-end px-6 py-3">
        <LanguageSwitcher v-model="locale" />
      </div>
    </div> -->
    <div :class="['fixed top-4 right-4 z-50', isLayoutPage ? 'hidden lg:block': 'block']">
      <LanguageSwitcher v-model="locale" />
    </div>

    <div v-if="isLayoutPage" class="min-h-screen bg-powder">

      <!-- Mobile Header -->
      <div class="lg:hidden bg-columbia shadow-lg">
        <div class="flex justify-between items-center p-4">
          <!-- Mobile Logo -->
          <h1 class="text-blue font-bold text-2xl">CSEI</h1>

          <div class="flex items-center space-x-3">
            <!-- Language Switcher -->
            <LanguageSwitcher v-model="locale" />

            <!-- Mobile Menu Toggle -->
            <button @click="toggleMobileSidebar"
              class="text-blue p-2 rounded-lg hover:bg-blue hover:bg-opacity-10 transition-colors">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16">
                </path>
              </svg>
            </button>
          </div>
        </div>

        <!-- Mobile Navbar Content -->
        <div class="px-4 pb-4" v-if="memberData.member">
          <h2 class="text-lg text-gray-700">{{ $t('dashboard.navbar.welcome', { member: memberData.member.member_name.split(' ')[0] }) }}</h2>
        </div>
      </div>

      <!-- Mobile Sidebar Overlay -->
      <div v-if="isMobileSidebarOpen" class="lg:hidden fixed inset-0 z-40 bg-white opacity-75"
        @click="closeMobileSidebar"></div>

      <!-- Desktop Layout -->
      <div class="lg:grid lg:grid-cols-5">
        <!-- Left Sidebar -->
        <div :class="[
          'lg:col-span-1 bg-columbia',
          'lg:block',
          // Mobile sidebar classes
          'fixed lg:static inset-y-0 left-0 z-50 w-64 lg:w-auto',
          'transform lg:transform-none transition-transform duration-300 ease-in-out',
          isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        ]">
          <Sidebar @close-mobile="closeMobileSidebar" />
        </div>

        <!-- Main Content Area -->
        <div class="lg:col-span-4 min-h-screen">
          <!-- Desktop Navbar -->
          <div class="hidden lg:block">
            <Navbar />
          </div>

          <!-- Content Grid - Responsive Layout -->
          <div class="lg:grid lg:grid-cols-4 xl:grid-cols-8 lg:gap-2 lg:p-4 p-2 space-y-2 lg:space-y-0">
            <!-- Main Content -->
            <div :class="[
              'bg-white rounded-xl shadow-lg order-2 lg:order-1',
              // Responsive column spans
              'lg:col-span-6 xl:col-span-6',
              // Show right sidebar on larger screens
              shouldShowRightSidebar ? 'lg:col-span-3 xl:col-span-3' : 'lg:col-span-4 xl:col-span-4'
            ]">
              <RouterView />
            </div>

            <!-- Right Sidebar/Menu - Hidden on medium, shown on large+ -->
            <div v-if="shouldShowRightSidebar" :class="[
              'bg-white rounded-lg shadow-lg order-1 lg:order-2',
              'lg:col-span-2 xl:col-span-2',
              // Hide on tablets, show on desktop
              'hidden xl:block'
            ]">
              <Menu />
            </div>

            <!-- Mobile Right Sidebar Toggle Button -->
            <button v-if="!shouldShowRightSidebar || true" @click="toggleMobileRightSidebar"
              class="xl:hidden fixed bottom-4 right-4 z-40 bg-blue text-white p-3 rounded-full shadow-lg transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Right Sidebar Modal -->
      <div v-if="isMobileRightSidebarOpen" class="xl:hidden">
        <!-- Overlay -->
        <div class="fixed inset-0 z-50 bg-white opacity-75" @click="closeMobileRightSidebar"></div>
        <!-- Sidebar Content -->
        <div class="fixed right-0 top-0 h-full w-80 bg-white shadow-xl z-50 transform transition-transform duration-300"
          @click.stop>
          <div class="flex justify-between items-center p-4">
            <h2 class="text-lg font-semibold">Profile</h2>
            <button @click="closeMobileRightSidebar" class="text-gray-500 hover:text-gray-700">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          <div class="h-full overflow-y-auto">
            <Menu />
          </div>
        </div>
      </div>
    </div>

    <div v-else>
      <RouterView />
    </div>
  </div>

  <div v-else>
    <DashboardSkeleton />
  </div>
</template>

<script setup>
import Sidebar from './components/layout/LeftSidebar.vue';
import Navbar from './components/layout/Navbar.vue';
import Menu from './components/layout/RightSidebar.vue';
import { RouterView, useRoute } from 'vue-router';
import { computed, onMounted, ref, onUnmounted, watch } from 'vue';
import { useAuthStore } from './stores/UserAuth';
import { useMemberStore } from './stores/MemberData';
import DashboardSkeleton from './components/skeleton/DashboardSkeleton.vue';
import { useI18n } from 'vue-i18n';
import LanguageSwitcher from './components/base/LanguageSwitcher.vue';

const route = useRoute()
const isLayoutPage = computed(() => route.meta.requiresAuth);
const auth = useAuthStore()
const memberData = useMemberStore()
const { locale } = useI18n()

// Mobile sidebar state
const isMobileSidebarOpen = ref(false)
const isMobileRightSidebarOpen = ref(false)

// Check if right sidebar should be shown (only for authenticated users with member data)
const shouldShowRightSidebar = computed(() => {
  return auth.user?.memberId && memberData.member
})

const toggleMobileSidebar = () => {
  isMobileSidebarOpen.value = !isMobileSidebarOpen.value
}

const closeMobileSidebar = () => {
  isMobileSidebarOpen.value = false
}

const toggleMobileRightSidebar = () => {
  isMobileRightSidebarOpen.value = !isMobileRightSidebarOpen.value
}

const closeMobileRightSidebar = () => {
  isMobileRightSidebarOpen.value = false
}

// Close mobile sidebars when route changes
watch(() => route.path, () => {
  closeMobileSidebar()
 
})

// Close mobile sidebars on window resize to desktop
const handleResize = () => {
  if (window.innerWidth >= 1024) { // lg breakpoint
    closeMobileSidebar()
  }
  if (window.innerWidth >= 1280) { // xl breakpoint
    closeMobileRightSidebar()
  }
}

onMounted(() => {
  if (!auth.isAuthResolved) {
    auth.checkAuth()
  }
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
/* Prevent body scroll when mobile sidebar is open */
body.mobile-sidebar-open {
  overflow: hidden;
}
</style>