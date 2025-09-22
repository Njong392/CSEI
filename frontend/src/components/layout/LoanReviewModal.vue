<template>
    <div v-if="isOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div class="flex justify-between items-center mb-4">
                <h3 class="text-lg font-semibold text-deepgray">{{ $t('modals.loanApplicationModal.title') }}</h3>

            </div>

            <div v-if="application" class="mb-6">
                <!-- Application Summary -->
                <div class="bg-gray-50 rounded-lg p-4 mb-4">
                    <h4 class="font-medium text-deepgray mb-3">{{ $t('detailPages.summary.title') }}</h4>
                    <div class="block md:grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span class="text-lightgray">{{ $t('detailPages.summary.applicationID') }}:</span>
                            <span class="ml-2 font-medium">{{ application.loan_application_id }}</span>
                        </div>
                        <div>
                            <span class="text-lightgray">{{ $t('modals.loanApplicationModal.applicant') }}:</span>
                            <span class="ml-2 font-medium">{{ application.applicant_name }}</span>
                        </div>
                        <div>
                            <span class="text-lightgray">{{ $t('detailPages.loanDetails.requestedAmount') }}:</span>
                            <span class="ml-2 font-medium">{{ formatAmount(application.amount) }} FCFA</span>
                        </div>
                        <div>
                            <span class="text-lightgray">{{ $t('detailPages.loanDetails.duration') }}:</span>
                            <span class="ml-2 font-medium">{{ application.duration }} months</span>
                        </div>
                        <div>
                            <span class="text-lightgray">{{ $t('detailPages.summary.currentStatus') }}:</span>
                            <StatusBadge :status="application.status" class="ml-2" />
                        </div>
                        <div>
                            <span class="text-lightgray">{{ $t('detailPages.summary.submittedDate') }}:</span>
                            <span class="ml-2 font-medium">{{ formatDate(application.submitted_at) }}</span>
                        </div>
                    </div>
                </div>

                <!-- Engagement Letter -->
                <div v-if="application.engagement_letter" class="bg-blue-50 rounded-lg p-4 mb-4">
                    <h4 class="font-medium text-deepgray mb-2">{{ $t('detailPages.engagementLetter.title') }}:</h4>
                    <div class="flex items-center gap-3">
                        
                        <div class="flex-1">
                            <p class="text-sm text-deepgray">{{ $t('modals.loanApplicationModal.engagementLetterDoc') }}:</p>
                            <button @click="viewEngagementLetter"
                                class="text-blue hover:text-blue-600 text-sm underline">
                                {{ $t('modals.loanApplicationModal.viewDoc') }}
                            </button>
                        </div>
                    </div>
                </div>

                <form @submit.prevent="handleSubmit">
                    <!-- Status Selection -->
                    <div class="mb-4">
                        <label class="block text-sm font-medium text-deepgray mb-2">{{ $t('modals.prospectApplicationModal.newStatus') }}:</label>
                        <div class="space-y-2">
                            <div v-for="option in statusOptions" :key="option.value"
                                class="flex items-center p-3 border rounded-lg cursor-pointer transition-colors"
                                :class="selectedStatus === option.value ? 'border-blue bg-blue-50' : 'border-gray-200 hover:bg-gray-50'"
                                @click="selectedStatus = option.value">
                                <input type="radio" :value="option.value" v-model="selectedStatus"
                                    class="mr-3 text-blue focus:ring-blue">
                                <div class="flex-1">
                                    <div class="font-medium text-deepgray">{{ $t(option.label) }}</div>
                                    <div class="text-xs text-lightgray">{{ option.description }}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Comment Section -->
                    <div class="mb-6">
                        <label class="block text-sm font-medium text-deepgray mb-2">
                            {{ $t('modals.loanApplicationModal.commentLabel') }} <span class="text-red-500">*</span>
                        </label>
                        <textarea v-model="comments" :placeholder="$t('modals.loanApplicationModal.commentPlaceholder')"
                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent"
                            rows="4" required></textarea>
                        <p class="text-xs text-lightgray mt-1">
                           {{ $t('modals.loanApplicationModal.commentPrompt') }}
                        </p>
                        <p class="text-red-500 text-xs">{{ error }}</p>
                    </div>

                    <!-- Action Buttons -->
                    <div class="flex gap-3 justify-end">
                        <BaseButton buttonType="button"
                            buttonStyle="px-4 py-2 border border-gray-300 rounded-md text-deepgray hover:bg-gray-50 transition-colors cursor-pointer"
                            @click="closeModal">
                            <template #buttonLabel>{{ $t('modals.prospectApplicationModal.cancelButton') }}</template>
                        </BaseButton>

                        <BaseButton buttonType="submit"
                            buttonStyle="px-4 py-2 bg-blue text-white rounded-md hover:bg-gray transition-colors cursor-pointer disabled:opacity-50"
                            :disabled="isSubmitting || !comments.trim() || !selectedStatusapplication.status ===
                                'approved' || application.status ===
                                'rejected' || loading === true">

                            <template #buttonLabel>
                                <span v-if="isSubmitting">

                                </span>
                                <span v-else>{{ $t('modals.prospectApplicationModal.submitButton') }}</span>
                            </template>
                        </BaseButton>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import StatusBadge from '@/components/layout/StatusBadge.vue'
import formatAmount from '@/utils/formatAmount'
import formatDate from '@/utils/formatDate'
import tableConfig from '@/config/tableConfig'


const props = defineProps({
    isOpen: Boolean,
    application: Object
})

const emit = defineEmits(['close', 'update'])

const selectedStatus = ref('')
const comments = ref('')
const isSubmitting = ref(false)
const error = ref('')

const statusOptions = tableConfig.loanApplications.statusOptions.slice(1,6)

const handleSubmit = async () => {
    if (!selectedStatus.value || !comments.value.trim()) {
        error.value = 'Please select a status and provide comments'
        return
    }

    isSubmitting.value = true
    error.value = ''

    try {
        emit('update', {
            status: selectedStatus.value,
            comments: comments.value.trim()
        })

        // Reset form
        comments.value = ''
        selectedStatus.value = ''
    } finally {
        isSubmitting.value = false
    }
}

const closeModal = () => {
    comments.value = ''
    selectedStatus.value = ''
    error.value = ''
    emit('close')
}

const viewEngagementLetter = () => {
    if (props.application?.engagement_letter_url) {
        window.open(props.application.engagement_letter_url, '_blank')
    }
}



// Reset form when modal opens with new application
watch(() => props.application, (newApp) => {
    if (newApp) {
        selectedStatus.value = newApp.status
        comments.value = ''
        error.value = ''
    }
})
</script>