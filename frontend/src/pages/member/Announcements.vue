<template>
    <main class="mt-4 p-5">
        <div class="mb-6">
            <h1 class="text-black font-medium text-3xl mb-4">{{ $t('announcements.pageTitle') }}</h1>

            <div class="block md:flex justify-between items-center">
                <p class="text-lightgray">{{ $t('announcements.pageSubtitle') }}</p>

                <!-- Admin Only: Post Announcement Button -->
                <BaseButton v-if="isAdmin" buttonType="button"
                    buttonStyle="bg-blue text-white px-4 py-2 rounded-md hover:bg-gray transition-colors cursor-pointer"
                    @click="showPostModal = true">
                    <template #buttonLabel>
                       {{ $t('announcements.postButton') }}
                    </template>
                </BaseButton>
            </div>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="flex justify-center items-center h-64">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue"></div>
        </div>

        <!-- Error State -->
        <div v-else-if="error" class="text-red-500 text-center p-4">
            <p>{{ $t('announcements.errorLoading', { error }) }}</p>
        </div>

        <!-- Announcements List -->
        <div v-else-if="announcements && announcements.length > 0" class="space-y-4">
            <div v-for="announcement in paginatedAnnouncements" :key="announcement.announcement_id"
                class="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
                <div class="p-6">
                    <div class="block md:flex justify-between items-start mb-4">
                        <div>
                            <p class="text-sm text-lightgray">
                                {{ $t('announcements.postedBy', {
                                    name: announcement.posted_by_name || $t('announcements.admin'),
                                    date: formatDate(announcement.posted_at)
                                }) }}
                            </p>
                        </div>

                        <!-- Admin Only: Delete Button -->
                        <BaseButton v-if="isAdmin" buttonType="button"
                            buttonStyle="px-3 py-1 border border-red-300 text-red-600 rounded-md hover:bg-red-50 transition-colors cursor-pointer"
                            @click="confirmDelete(announcement.announcement_id)">
                            <template #buttonLabel>
                                {{ $t('announcements.deleteButton') }}
                            </template>
                        </BaseButton>
                    </div>

                    <!-- Announcement Content -->
                    <div class="bg-gray-50 border-l-4 border-blue p-4 rounded-md">
                        <p class="text-deepgray whitespace-pre-wrap">{{ announcement.announcement_content }}</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Empty State -->
        <div v-else class="text-center py-12">
            <i class="fas fa-bullhorn text-6xl text-gray-300 mb-4"></i>
            <h3 class="text-xl font-medium text-deepgray mb-2">{{ $t('announcements.emptyTitle') }}</h3>
            <p class="text-lightgray mb-6">{{ $t('announcements.emptySubtitle') }}</p>

            <BaseButton v-if="isAdmin" buttonType="button"
                buttonStyle="bg-blue text-white px-6 py-3 rounded-md hover:bg-gray transition-colors cursor-pointer"
                @click="showPostModal = true">
                <template #buttonLabel>
                    {{ $t('announcements.postFirstButton') }}
                </template>
            </BaseButton>
        </div>

        <!-- Post Announcement Modal -->
        <announcementModal
            :is-open="showPostModal"
            @close="showPostModal = false"
            @success="successMessage = $event"
            :fetchAnnouncements="fetchAnnouncements"
        />
        

        <!-- Delete Confirmation Modal -->
         <DeleteAnnouncementModal
        
            :is-open="showDeleteModal"
            @close="showDeleteModal = false"
            @success="successMessage = $event"
            :fetchAnnouncements="fetchAnnouncements"
            @announcementToDelete="announcementToDelete = $event"
        />

        <!-- Success Message -->
        <div v-if="successMessage"
            class="fixed bottom-4 right-4 bg-green-50 border border-green-200 rounded-md p-4 shadow-lg z-50 max-w-md">
            <div class="flex items-center">
               
                <p class="text-green-800">{{ successMessage }}</p>
            </div>
        </div>

        <!-- Pagination -->
         <div class="flex justify-center mt-4" v-if="totalPages > 1">
            <BasePagination :currentPage="currentPage" :totalPages="totalPages" @page-changed="handlePageChange" />

         </div>
    </main>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import { useAuthStore } from '@/stores/UserAuth'
import fetchWithCookies from '@/utils/fetchWrapper'
import formatDate from '@/utils/formatDate'
import announcementModal from '@/components/layout/announcementModal.vue'
import DeleteAnnouncementModal from '@/components/layout/DeleteAnnouncementModal.vue'
import BasePagination from '@/components/base/BasePagination.vue'

const auth = useAuthStore()
const baseUrl = `${import.meta.env.VITE_API_URL}/announcements`

const announcements = ref([])
const loading = ref(true)
const error = ref(null)
const showPostModal = ref(false)
const showDeleteModal = ref(false)
const successMessage = ref('')
const announcementToDelete = ref(null)
const currentPage = ref(1)
const itemsPerPage = 3

const isAdmin = computed(() => auth.user?.role?.trim() === 'admin')

const fetchAnnouncements = async () => {
    loading.value = true
    try {
        const res = await fetchWithCookies(`${baseUrl}`)
        announcements.value = res
    } catch (err) {
        error.value = err.message
    } finally {
        loading.value = false
    }
}

const paginatedAnnouncements = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage
    const end = start + itemsPerPage
    return announcements.value.slice(start, end)
})

const totalPages = computed(() => Math.ceil(announcements.value.length / itemsPerPage))

const handlePageChange = (page) => {
    currentPage.value = page
}


const confirmDelete = (announcementId) => {
    announcementToDelete.value = announcementId
    showDeleteModal.value = true
}



onMounted(() => {
    fetchAnnouncements()
})
</script>