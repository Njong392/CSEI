<template>
    <div v-if="isOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
            <div class="flex justify-between items-center mb-4">
                <h3 class="text-lg font-semibold text-deepgray">{{ $t('announcements.modalTitle') }}</h3>
                <button @click="closePostModal" class="text-gray-400 hover:text-gray-600">
                    Close
                </button>
            </div>

            <form @submit.prevent="postAnnouncement">
                <!-- Announcement Content -->
                <div class="mb-6">
                    <label class="block text-sm font-medium text-deepgray mb-2">
                        {{ $t('announcements.modalLabel') }} <span class="text-red-500">*</span>
                    </label>
                    <textarea v-model="announcementForm.content" :placeholder="$t('announcements.modalPlaceholder')"
                        rows="8"
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue focus:border-blue"
                        required @change="postError = ''"></textarea>
                    <p class="text-xs text-gray-500 mt-1">
                        {{ $t('announcements.modalCharCount', { count: announcementForm.content.length }) }}
                        {{ announcementForm.content.length < 10 ? $t('announcements.modalCharMin') : '' }} </p>
                </div>

                <!-- Email Preview Notice -->
                <div class="mb-6 p-3 bg-blue-50 border border-blue-200 rounded-md">
                    <div class="flex items-start">
                        <i class="fas fa-info-circle text-blue mr-2 mt-1"></i>
                        <div>
                            <p class="text-sm text-blue-800 font-medium">{{ $t('announcements.emailNoticeTitle') }}</p>
                            <p class="text-xs text-blue-700 mt-1">
                                {{ $t('announcements.emailNoticeBody') }}
                            </p>
                        </div>
                    </div>
                </div>

                <!-- Error Message -->
                <div v-if="postError" class="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                    <p class="text-red-800 text-sm">{{ postError }}</p>
                </div>

                <!-- Action Buttons -->
                <div class="flex gap-3 justify-end">
                    <BaseButton buttonType="button"
                        buttonStyle="px-4 py-2 border border-gray-300 rounded-md text-deepgray hover:bg-gray-50 transition-colors cursor-pointer"
                        @click="closePostModal">
                        <template #buttonLabel>{{ $t('announcements.cancel') }}</template>
                    </BaseButton>

                    <BaseButton buttonType="submit"
                        buttonStyle="px-4 py-2 bg-blue text-white rounded-md hover:bg-blue-600 transition-colors cursor-pointer disabled:opacity-50"
                        :disabled="isSubmitting || announcementForm.content.trim().length < 10">
                        <template #buttonLabel>
                            <span v-if="isSubmitting">
                                {{ $t('announcements.posting') }}
                            </span>
                            <span v-else>{{ $t('announcements.postButton') }}</span>
                        </template>
                    </BaseButton>
                </div>
            </form>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import { useI18n } from 'vue-i18n'
import fetchWithCookies from '@/utils/fetchWrapper'


const props = defineProps({
    isOpen: Boolean,
    success: String,
    fetchAnnouncements: Function
    
})

const announcementForm = ref({
    content: ''
})

const emit = defineEmits(['close', 'success'])
const isSubmitting = ref(false)
const postError = ref('')
const { t } = useI18n()
const baseUrl = `${import.meta.env.VITE_API_URL}/announcements`

const closePostModal = () => {
    announcementForm.value.content = ''
    postError.value = ''
    emit('close')
}

const postAnnouncement = async () => {
    if (announcementForm.value.content.trim().length < 10) {
        postError.value = t('announcements.errorPost')
        return
    }

    isSubmitting.value = true
    postError.value = ''

    try {
        await fetchWithCookies(baseUrl, 'POST', {
            announcementContent: announcementForm.value.content
        })

        emit('success',
            t('announcements.successPost')
        )
        closePostModal()
        await props.fetchAnnouncements()

        setTimeout(() => {
            emit('success', '')
        }, 5000)
    } catch (err) {
        postError.value = err.message
    } finally {
        isSubmitting.value = false
    }
    
}

</script>