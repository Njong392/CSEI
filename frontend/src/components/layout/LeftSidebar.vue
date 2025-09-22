<template>
    <menu class="flex-col p-3 md:p-4 lg:p-7 min-h-screen flex justify-between lg:static lg:w-auto w-64">
        <!-- Mobile Close Button -->
        <button @click="$emit('closeMobile')"
            class="lg:hidden absolute top-4 right-4 text-blue p-2 hover:bg-blue hover:bg-opacity-10 rounded-lg transition-colors z-10">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
        </button>

        <main>
            <!--Logo-->
            <h1 class="text-blue font-bold text-2xl md:text-4xl lg:text-6xl pl-3 mb-2 lg:mb-0 mt-8 lg:mt-0">
                CSEI
            </h1>

            <!--Page links-->
            <div class="mt-4 md:mt-6 lg:mt-8 text-base md:text-lg lg:text-xl flex flex-col gap-3 md:gap-4 lg:gap-8">
                <template v-for="sidebarLink in sidebarLinks" :key="sidebarLink.label">
                    <ul v-if="canView(sidebarLink)">
                        <RouterLink :to="sidebarLink.route" :class="[
                            'block p-2 md:p-3 lg:p-2 rounded-lg transition-colors hover:bg-blue hover:text-white hover:bg-opacity-10',
                            isActiveLink(sidebarLink.route) ? 'text-white bg-blue bg-opacity-20' : 'text-black'
                        ]" @click="$emit('closeMobile')">
                            <div class="flex gap-3 md:gap-4 lg:gap-6 items-center">
                                <span class="w-4 md:w-5 lg:w-auto text-center">
                                    <font-awesome-icon :icon="sidebarLink.icon" />
                                </span>
                                <span class="text-sm lg:text-lg overflow-hidden whitespace-nowrap text-ellipsis max-w-full">
                                    {{ $t(sidebarLink.label) }}
                                </span>
                            </div>
                        </RouterLink>
                    </ul>
                </template>
            </div>
        </main>

        <!--Menu footer-->
        <div class="justify-end text-base md:text-lg lg:text-xl flex flex-col gap-2 md:gap-3 lg:gap-4">
            <ul v-for="sidebarFooterLink in sidebarFooterLinks" :key="sidebarFooterLink.label">
                <li v-if="sidebarFooterLink.action" class="relative">
                    <button @click="handleAction(sidebarFooterLink.action)"
                        class="flex gap-3 md:gap-4 lg:gap-6 w-full text-left text-black cursor-pointer p-2 md:p-3 lg:p-2 rounded-lg transition-colors hover:text-white hover:bg-blue hover:bg-opacity-10 items-center">
                        <span class="w-4 md:w-5 lg:w-auto text-center">
                            <font-awesome-icon :icon="sidebarFooterLink.icon" />
                        </span>
                        <span class="text-sm lg:text-lg">
                            {{ $t(sidebarFooterLink.label) }}
                        </span>
                    </button>
                    <!--Log out prompt box-->
                    <LogoutPrompt v-if="showLogoutPrompt && sidebarFooterLink.action === 'logout'"
                        @close="closeLogoutPrompt" @confirm="confirmLogout" />
                </li>
                <li v-else>
                    <RouterLink :to="sidebarFooterLink.route" :class="[
                        'block p-2 md:p-3 lg:p-2 rounded-lg transition-colors hover:bg-blue hover:bg-opacity-10',
                        isActiveLink(sidebarFooterLink.route) ? 'text-blue bg-blue bg-opacity-10' : 'text-black'
                    ]" @click="$emit('closeMobile')">
                        <div class="flex gap-3 md:gap-4 lg:gap-6 items-center">
                            <span class="w-4 md:w-5 lg:w-auto text-center">
                                <font-awesome-icon :icon="sidebarFooterLink.icon" />
                            </span>
                            <span class="text-sm md:text-base lg:text-xl">
                                {{ sidebarFooterLink.label }}
                            </span>
                        </div>
                    </RouterLink>
                </li>
            </ul>
        </div>
    </menu>
</template>

<script setup>
import pageConfig from '@/config/pageConfig';
import { RouterLink, useRoute } from 'vue-router';
import LogoutPrompt from './LogoutPrompt.vue';
import { ref } from 'vue';
import { useAuthStore } from '@/stores/UserAuth';

// Define emits
defineEmits(['closeMobile'])

const sidebarLinks = pageConfig.sidebarLinks
const sidebarFooterLinks = pageConfig.sidebarFooterLinks
const showLogoutPrompt = ref(false)
const auth = useAuthStore()

const isActiveLink = (routePath) => {
    const route = useRoute()
    return route.path === routePath
}

const canView = (link) => {
    if (!link.roles) {
        return true
    }
    if (!auth.user || !auth.user.role) {
        return false
    }
    return link.roles.includes(auth.user.role.trim())
}

const handleAction = (action) => {
    if (action === 'logout') {
        showLogoutPrompt.value = true
    }
}

const closeLogoutPrompt = () => {
    showLogoutPrompt.value = false
}

const confirmLogout = () => {
    showLogoutPrompt.value = false
    auth.logout()
}
</script>

