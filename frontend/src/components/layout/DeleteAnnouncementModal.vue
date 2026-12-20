<template>
    <div v-if="isOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 class="text-lg font-semibold text-deepgray mb-4">{{ $t('announcements.confirmDeleteTitle') }}</h3>
            <p class="text-gray-700 mb-6">{{ $t('announcements.confirmDeleteBody') }}</p>

            <div class="flex gap-3 justify-end">
                <BaseButton buttonType="button"
                    buttonStyle="px-4 py-2 border border-gray-300 rounded-md text-deepgray hover:bg-gray-50 transition-colors cursor-pointer"
                    @click="closeDeleteModal">
                    <template #buttonLabel>{{ $t('announcements.cancel') }}</template>
                </BaseButton>

                <BaseButton buttonType="button"
                    buttonStyle="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors cursor-pointer"
                    @click="deleteAnnouncement">
                    <template #buttonLabel>
                        <span v-if="isDeleting">
                            {{ $t('announcements.deleting') }}
                        </span>
                        <span v-else>{{ $t('announcements.deleteButton') }}</span>
                    </template>
                </BaseButton>
            </div>
        </div>
    </div>

</template>

<script setup>
import fetchWithCookies from '@/utils/fetchWrapper'
import { useI18n } from 'vue-i18n'
import { ref } from 'vue'
import BaseButton from '../base/BaseButton.vue'

const isDeleting = ref(false)
const baseUrl = `${import.meta.env.VITE_API_URL}/announcements`
const error = ref(null)
const { t } = useI18n()

const props = defineProps({
    isOpen: Boolean,
    isDeleting: Boolean,
    announcementToDelete: String,
    success: String,
    fetchAnnouncements: Function
})

const emit = defineEmits(['close', 'success', 'announcementToDelete'])

const closeDeleteModal = () => {
    emit('close')
}

const deleteAnnouncement = async () => {
    isDeleting.value = true

    try {
        await fetchWithCookies(`${baseUrl}/${props.announcementToDelete}`, 'DELETE')

        emit('success', t('announcements.successDelete'))
        
        closeDeleteModal()
        await props.fetchAnnouncements()
        emit('announcementToDelete', null)
        setTimeout(() => {
            emit('success', '')
        }, 5000)
    } catch (err) {
        error.value = err.message
    } finally {
        isDeleting.value = false
    }
}

</script>