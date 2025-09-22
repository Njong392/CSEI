<template>
    <div class="max-w-4xl mx-auto p-6">
        <!-- Header -->
        <div class="mb-6">
            <button @click="goBack" class="flex items-center text-blue hover:text-blue-600 mb-4 transition-colors">
                < {{ $t('detailPages.prospectDetailView.backToApplications') }} </button>

                    <div class="block md:flex justify-between items-start">
                        <div>
                            <h1 class="text-3xl font-bold text-deepgray mb-2">{{
                                $t('detailPages.prospectDetailView.pageTitle') }}</h1>
                            <p class="text-lightgray">{{ $t('detailPages.prospectDetailView.pagesubTitle') }}</p>
                        </div>

                        <div class="flex items-center gap-4">
                            <status-badge v-if="prospect" :status="prospect.prospect_status" size="large" />
                            <BaseButton v-if="prospect" buttonType="button"
                                buttonStyle="bg-blue text-white px-4 py-2 rounded-md hover:bg-gray transition-colors cursor-pointer disabled:opacity-25"
                                @click="showStatusModal = true"
                                :disabled="prospect.prospect_status === 'approved' || prospect.prospect_status === 'rejected' || loading === true">
                                <template #buttonLabel>
                                    {{ $t('detailPages.prospectDetailView.buttonLabel') }}
                                </template>
                            </BaseButton>
                        </div>
                    </div>
        </div>

        <!-- Success Message -->
        <div v-if="updateSuccess" class="bg-green-50 border border-green-200 rounded-md p-4 mb-6">
            <div class="flex items-center">

                <p class="text-green-800">Status updated successfully! Email notification sent to prospect.</p>
            </div>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="flex justify-center items-center h-64">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue"></div>
        </div>

        <!-- Error State -->
        <div v-else-if="error" class="bg-red-50 border border-red-200 rounded-md p-4">
            <div class="flex items-center">

                <p class="text-red-800">{{ $t('detailPages.prospectDetailView.errorLoading', {error: error}) }}</p>
            </div>
        </div>

        <!-- Prospect Details -->
        <div v-else-if="prospect" class="bg-white rounded-lg shadow-lg overflow-hidden">
            <!-- Personal Information Section -->
            <div class="border-b border-gray-200">
                <div class="px-6 py-4 bg-gray-50">
                    <h2 class="text-xl font-semibold text-deepgray flex items-center">

                        {{ $t('detailPages.prospectDetailView.applicationInfo') }}
                    </h2>
                </div>
                <div class="p-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-sm font-medium text-lightgray mb-1">{{
                                $t('detailPages.prospectDetailView.prospectName') }}</label>
                            <p class="text-lg font-semibold text-deepgray">{{ prospect.prospect_name }}</p>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-lightgray mb-1">{{
                                $t('detailPages.prospectDetailView.DOB') }}</label>
                            <p class="text-deepgray">{{ formatDate(prospect.date_of_birth) }} ({{
                                calculateAge(prospect.date_of_birth) }} years old)</p>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-lightgray mb-1">Email</label>
                            <p class="text-deepgray">{{ $t('detailPages.prospectDetailView.email') }}</p>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-lightgray mb-1">{{
                                $t('detailPages.prospectDetailView.phone') }}</label>
                            <p class="text-deepgray">{{ prospect.first_telephone_line }}</p>
                        </div>
                        <div v-if="prospect.second_telephone_line">
                            <label class="block text-sm font-medium text-lightgray mb-1">{{
                                $t('detailPages.prospectDetailView.secondaryPhone') }}</label>
                            <p class="text-deepgray">{{ prospect.second_telephone_line }}</p>
                        </div>
                        <div v-if="prospect.telegram_contact">
                            <label class="block text-sm font-medium text-lightgray mb-1">{{
                                $t('detailPages.prospectDetailView.telegram') }}</label>
                            <p class="text-deepgray">{{ prospect.telegram_contact }}</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Address Information Section -->
            <div class="border-b border-gray-200">
                <div class="px-6 py-4 bg-gray-50">
                    <h2 class="text-xl font-semibold text-deepgray flex items-center">
                        {{ $t('detailPages.prospectDetailView.addressInfo') }}

                    </h2>
                </div>
                <div class="p-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-sm font-medium text-lightgray mb-1">{{
                                $t('detailPages.prospectDetailView.addressLine1') }}</label>
                            <p class="text-deepgray">{{ prospect.first_address_line }}</p>
                        </div>
                        <div v-if="prospect.second_address_line">
                            <label class="block text-sm font-medium text-lightgray mb-1">{{
                                $t('detailPages.prospectDetailView.addressLine2') }}</label>
                            <p class="text-deepgray">{{ prospect.second_address_line }}</p>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-lightgray mb-1">{{
                                $t('detailPages.prospectDetailView.city') }}</label>
                            <p class="text-deepgray">{{ prospect.city }}</p>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-lightgray mb-1">{{
                                $t('detailPages.prospectDetailView.country') }}</label>
                            <p class="text-deepgray">{{ prospect.country }}</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Emergency Contact Section -->
            <div class="border-b border-gray-200">
                <div class="px-6 py-4 bg-gray-50">
                    <h2 class="text-xl font-semibold text-deepgray flex items-center">
                        {{ $t('detailPages.prospectDetailView.emergencyContact') }}
                    </h2>
                </div>
                <div class="p-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-sm font-medium text-lightgray mb-1">{{
                                $t('detailPages.prospectDetailView.contactName') }}</label>
                            <p class="text-deepgray">{{ prospect.emergency_contact }}</p>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-lightgray mb-1">{{
                                $t('detailPages.prospectDetailView.emergencyPhone') }}</label>
                            <p class="text-deepgray">{{ prospect.emergency_phonenumber }}</p>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-lightgray mb-1">{{
                                $t('detailPages.prospectDetailView.emergencyEmail') }}</label>
                            <p class="text-deepgray">{{ prospect.emergency_email }}</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Financial Information Section -->
            <div class="border-b border-gray-200">
                <div class="px-6 py-4 bg-gray-50">
                    <h2 class="text-xl font-semibold text-deepgray flex items-center">

                        {{ $t('detailPages.prospectDetailView.financialInfo') }}
                    </h2>
                </div>
                <div class="p-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-sm font-medium text-lightgray mb-1">{{
                                $t('detailPages.prospectDetailView.monthlyCommitment') }}</label>
                            <p class="text-2xl font-bold text-deepgray">
                                {{ formatAmount(prospect.monthly_commitment) }}
                                <span class="text-sm font-normal text-lightgray">FCFA</span>
                            </p>
                        </div>
                        <div v-if="prospect.referrer_id">
                            <label class="block text-sm font-medium text-lightgray mb-1">{{
                                $t('detailPages.prospectDetailView.referrerID') }}</label>
                            <p class="text-deepgray">{{ prospect.referrer_id }}</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Document Card -->
            <div class="border-b border-gray-200" v-if="prospect.national_id || prospect.admission_fees">
                <div class="px-6 py-4 bg-gray-50">
                    <h2 class="text-xl font-semibold text-deepgray flex items-center">

                        {{ $t('detailPages.prospectDetailView.documents') }}
                    </h2>
                </div>
                <div class="p-6">
                    <div class="flex flex-col gap-4 p-4 bg-red-50 rounded-lg">

                        <div class="flex-1">
                            <h4 class="font-medium text-deepgray">{{ $t('detailPages.prospectDetailView.documentsTitle')
                                }}</h4>
                            <p class="text-sm text-lightgray mt-1">
                                {{ $t('detailPages.prospectDetailView.documentsSubtitle') }}
                            </p>
                        </div>
                        <div class="flex flex-col gap-2 md:block">
                            <BaseButton buttonType="button"
                                buttonStyle="px-2 md:px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors cursor-pointer mr-2"
                                @click="viewNationalId">
                                <template #buttonLabel>
                                    {{ $t('detailPages.prospectDetailView.nationalIdLabel') }}
                                </template>
                            </BaseButton>

                            <BaseButton buttonType="button"
                                buttonStyle="px-2 md:px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors cursor-pointer"
                                @click="viewAdmissionFees">
                                <template #buttonLabel>
                                    {{ $t('detailPages.prospectDetailView.admissionFeesLabel') }}
                                </template>
                            </BaseButton>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Application Status Section -->
            <div class="border-b border-gray-200">
                <div class="px-6 py-4 bg-gray-50">
                    <h2 class="text-xl font-semibold text-deepgray flex items-center">

                        {{ $t('detailPages.prospectDetailView.applicationStatus') }}
                    </h2>
                </div>
                <div class="p-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-sm font-medium text-lightgray mb-1">{{
                                $t('detailPages.prospectDetailView.status') }}</label>
                            <StatusBadge :status="prospect.prospect_status" size="large" />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-lightgray mb-1">{{
                                $t('detailPages.prospectDetailView.applicationDate') }}</label>
                            <p class="text-deepgray">{{ formatDate(prospect.submitted_at) }}</p>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-lightgray mb-1">{{
                                $t('detailPages.prospectDetailView.termsAgreed') }}</label>
                            <p class="text-deepgray">

                                {{ prospect.sworn_statement ? 'Yes' : 'No' }}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Action Buttons -->
            <div class="px-6 py-4 bg-gray-50 flex justify-end gap-3">
                <BaseButton buttonType="button"
                    buttonStyle="px-4 py-2 border border-gray-300 rounded-md text-deepgray hover:bg-gray-50 transition-colors cursor-pointer"
                    @click="goBack">
                    <template #buttonLabel>
                        {{ $t('detailPages.prospectDetailView.backToList') }}
                    </template>
                </BaseButton>

                <BaseButton buttonType="button"
                    buttonStyle="bg-blue text-white px-4 py-2 rounded-md hover:bg-gray transition-colors cursor-pointer disabled:opacity-25"
                    @click="showStatusModal = true"
                    :disabled="prospect.prospect_status === 'approved' || prospect.prospect_status === 'rejected' || loading === true">
                    <template #buttonLabel>
                        {{ $t('detailPages.prospectDetailView.updateStatus') }}
                    </template>
                </BaseButton>
            </div>
        </div>

        <!-- Status Update Modal -->
        <StatusUpdateModal :is-open="showStatusModal" :current-status="prospect?.prospect_status"
            :prospect-name="prospect?.prospect_name" @close="showStatusModal = false" @update="updateProspectStatus" />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import BaseButton from '@/components/base/BaseButton.vue';
import StatusBadge from '@/components/layout/StatusBadge.vue';
import StatusUpdateModal from '@/components/layout/StatusUpdateModal.vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/UserAuth';
import formatAmount from '@/utils/formatAmount';
import formatDate from '@/utils/formatDate';
import calculateAge from '@/utils/calculateAge';
import fetchWithCookies from '@/utils/fetchWrapper';

const prospect = ref(null)
const loading = ref(true)
const error = ref(null)
const showStatusModal = ref(false)
const updateSuccess = ref(false)
const route = useRoute()
const auth = useAuthStore()
const router = useRouter()

const baseUrl = `${import.meta.env.VITE_API_URL}/prospects/${route.params.id}`

const fetchProspect = async() => {
    if (auth.isAuthenticated && auth.user.memberId) {
        loading.value = true
        try {
            const res = await fetchWithCookies(`${baseUrl}`)
            prospect.value = res
            //console.log(memberTransaction.value)
        } catch (err) {
            error.value = err.message
        } finally {
            loading.value = false
        }
    }
}

const viewNationalId = () => {
    // Use the presigned URL that should be generated by the backend
    if (prospect.value?.national_id_url) {
        window.open(prospect.value.national_id_url, '_blank');
    } else if (prospect.value?.national_id) {
        // If no presigned URL, show error message
        alert('Document access unavailable. Please refresh the page and try again.');
    } else {
        alert('No national ID available for this application.');
    }
};

const viewAdmissionFees = () => {
    // Use the presigned URL that should be generated by the backend
    if (prospect.value?.admission_fees_url) {
        window.open(prospect.value.admission_fees_url, '_blank');
    } else if (prospect.value?.admission_fees) {
        // If no presigned URL, show error message
        alert('Document access unavailable. Please refresh the page and try again.');
    } else {
        alert('No admission fees available for this application.');
    }
};

const updateProspectStatus = async({ status, comment}) => {
    try{
        await fetchWithCookies(`${baseUrl}`, "PATCH", {
            status: status,
            comment: comment,
            modifiedBy: auth.user.memberId
        })
        updateSuccess.value = true
        showStatusModal.value = false
        prospect.value.prospect_status = status
    } catch(err){
        error.value = err.message
    }
}

const goBack = () => {
    router.back()
}

onMounted(() => {
    fetchProspect()

})


</script>