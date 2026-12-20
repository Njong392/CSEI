<template>
    <div class="max-w-4xl mx-auto p-6">
        <div class="mb-6 block md:flex justify-between items-center">
            <div class="mb-4 md:mb-0">
                <h1 class="text-3xl font-bold text-deepgray mb-2">{{ $t('forms.updateForm.pageTitle') }}</h1>
                <p class="text-lightgray">{{ $t('forms.updateForm.pageSubtitle') }}</p>
            </div>

            <RouterLink to="/request-reset" class=" text-white bg-blue p-2 rounded-lg">
                {{ $t('resetPassword.title') }}
            </RouterLink>
        </div>

        <!-- Success Message -->
        <div v-if="isSuccess" class="bg-green-50 border border-green-200 rounded-md p-4 mb-6">
            <div class="flex items-center">

                <p class="text-green-800 font-medium">{{ $t('forms.updateForm.success') }}</p>
            </div>
        </div>

        <div class="bg-white rounded-lg shadow-lg overflow-hidden">
            <!-- Profile Picture Section -->
            <div class="border-b border-gray-200">
                <div class="px-6 py-4 bg-gray-50">
                    <h2 class="text-xl font-semibold text-deepgray">{{ $t('forms.updateForm.profilePicture') }}</h2>
                </div>
                <div class="p-6">
                    <div class="flex items-center space-x-6">
                        <!-- Current Profile Picture -->
                        <div class="relative">
                            <div
                                class="w-24 h-24 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
                                <img v-if="profilePictureUrl || form.profile_picture_url"
                                    :src="profilePictureUrl || form.profile_picture_url" alt="Profile picture"
                                    class="w-full h-full object-cover" />

                            </div>
                        </div>

                        <!-- Upload New Picture -->
                        <div class="flex-1">
                            <div class="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue transition-colors cursor-pointer"
                                :class="{ 'border-blue bg-blue-50': pictureDragOver }" @click="pictureFileInput.click()"
                                @dragover.prevent="pictureDragOver = true" @dragleave="pictureDragOver = false"
                                @drop.prevent="handlePictureFileDrop">

                                <input ref="pictureFileInput" type="file"
                                    accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                                    @change="handlePictureFileSelect" class="hidden" />

                                <div v-if="!selectedPicture">

                                    <p class="text-sm font-medium text-deepgray">{{ $t('forms.updateForm.dropPhoto') }}
                                    </p>
                                    <p class="text-xs text-lightgray">{{ $t('forms.updateForm.photoHint') }}</p>
                                </div>

                                <div v-else class="flex items-center justify-center gap-3">
                                    <div>
                                        <p class="font-medium text-deepgray">{{ selectedPicture.name }}</p>
                                        <p class="text-sm text-lightgray">{{ formatFileSize(selectedPicture.size) }}</p>
                                    </div>
                                    <button type="button" @click.stop="removePicture"
                                        class="text-red-500 hover:text-red-700 text-xs">
                                        {{ $t('forms.updateForm.remove') }}
                                    </button>
                                </div>
                            </div>

                            <!-- Upload Progress -->
                            <div v-if="pictureUploadProgress > 0 && pictureUploadProgress < 100" class="mt-3">
                                <div class="flex justify-between text-sm text-lightgray mb-1">
                                    <span>{{ $t('forms.updateForm.uploading') }}</span>
                                    <span>{{ pictureUploadProgress }}%</span>
                                </div>
                                <div class="w-full bg-gray-200 rounded-full h-2">
                                    <div class="bg-blue h-2 rounded-full transition-all duration-300"
                                        :style="{ width: pictureUploadProgress + '%' }"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Personal Information Section -->
            <div class="border-b border-gray-200">
                <div class="px-6 py-4 bg-gray-50">
                    <h2 class="text-xl font-semibold text-deepgray">{{ $t('forms.updateForm.personalInfo') }}</h2>
                </div>
                <div class="p-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <!-- Full Name -->
                        <div>
                            <label class="block text-sm font-medium text-deepgray mb-2">{{
                                $t('forms.updateForm.fullName') }}</label>
                            <BaseInput inputType="text" :inputPlaceholder="$t('forms.updateForm.fullNamePlaceholder')"
                                inputStyle="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent"
                                v-model:inputValue="form.member_name" @input="clearError" />
                        </div>

                        <!-- Email -->
                        <div>
                            <label class="block text-sm font-medium text-deepgray mb-2">{{ $t('forms.updateForm.email')
                                }}</label>
                            <BaseInput inputType="email" :inputPlaceholder="$t('forms.updateForm.emailPlaceholder')"
                                inputStyle="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent"
                                v-model:inputValue="form.email" @input="clearError" />
                        </div>

                        <!-- Primary Phone -->
                        <div>
                            <label class="block text-sm font-medium text-deepgray mb-2">{{
                                $t('forms.updateForm.primaryPhone') }}</label>
                            <BaseInput inputType="tel"
                                :inputPlaceholder="$t('forms.updateForm.primaryPhonePlaceholder')"
                                inputStyle="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent"
                                v-model:inputValue="form.first_telephone_line" @input="clearError" />
                        </div>

                        <!-- Secondary Phone -->
                        <div>
                            <label class="block text-sm font-medium text-deepgray mb-2">{{
                                $t('forms.updateForm.secondaryPhone') }}</label>
                            <BaseInput inputType="tel"
                                :inputPlaceholder="$t('forms.updateForm.secondaryPhonePlaceholder')"
                                inputStyle="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent"
                                v-model:inputValue="form.second_telephone_line" @input="clearError" />
                        </div>

                        <!-- Telegram -->
                        <div>
                            <label class="block text-sm font-medium text-deepgray mb-2">{{
                                $t('forms.updateForm.telegram') }}</label>
                            <BaseInput inputType="text" :inputPlaceholder="$t('forms.updateForm.telegramPlaceholder')"
                                inputStyle="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent"
                                v-model:inputValue="form.telegram_contact" @input="clearError" />
                        </div>
                    </div>
                </div>
            </div>

            <!-- Address Section -->
            <div class="border-b border-gray-200">
                <div class="px-6 py-4 bg-gray-50">
                    <h2 class="text-xl font-semibold text-deepgray">{{ $t('forms.updateForm.addressInfo') }}</h2>
                </div>
                <div class="p-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <!-- Address Line 1 -->
                        <div class="md:col-span-2">
                            <label class="block text-sm font-medium text-deepgray mb-2">{{
                                $t('forms.updateForm.address1') }}</label>
                            <BaseInput inputType="text" :inputPlaceholder="$t('forms.updateForm.address1Placeholder')"
                                inputStyle="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent"
                                v-model:inputValue="form.first_address_line" @input="clearError" />
                        </div>

                        <!-- Address Line 2 -->
                        <div class="md:col-span-2">
                            <label class="block text-sm font-medium text-deepgray mb-2">{{
                                $t('forms.updateForm.address2') }}</label>
                            <BaseInput inputType="text" :inputPlaceholder="$t('forms.updateForm.address2Placeholder')"
                                inputStyle="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent"
                                v-model:inputValue="form.second_address_line" @input="clearError" />
                        </div>

                        <!-- City -->
                        <div>
                            <label class="block text-sm font-medium text-deepgray mb-2">{{ $t('forms.updateForm.city')
                                }}</label>
                            <BaseInput inputType="text" :inputPlaceholder="$t('forms.updateForm.cityPlaceholder')"
                                inputStyle="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent"
                                v-model:inputValue="form.city" @input="clearError" />
                        </div>

                        <!-- Country -->
                        <div>
                            <label class="block text-sm font-medium text-deepgray mb-2">{{
                                $t('forms.updateForm.country') }}</label>
                            <BaseInput inputType="text" :inputPlaceholder="$t('forms.updateForm.countryPlaceholder')"
                                inputStyle="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent"
                                v-model:inputValue="form.country" @input="clearError" />
                        </div>
                    </div>
                </div>
            </div>

            <!-- Emergency Contact Section -->
            <div class="border-b border-gray-200">
                <div class="px-6 py-4 bg-gray-50">
                    <h2 class="text-xl font-semibold text-deepgray">{{ $t('forms.updateForm.emergencyContact') }}</h2>
                </div>
                <div class="p-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <!-- Emergency Contact Name -->
                        <div>
                            <label class="block text-sm font-medium text-deepgray mb-2">{{
                                $t('forms.updateForm.emergencyContactName') }}</label>
                            <BaseInput inputType="text"
                                :inputPlaceholder="$t('forms.updateForm.emergencyContactNamePlaceholder')"
                                inputStyle="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent"
                                v-model:inputValue="form.emergency_contact" @input="clearError" />
                        </div>

                        <!-- Emergency Phone -->
                        <div>
                            <label class="block text-sm font-medium text-deepgray mb-2">{{
                                $t('forms.updateForm.emergencyPhone') }}</label>
                            <BaseInput inputType="tel"
                                :inputPlaceholder="$t('forms.updateForm.emergencyPhonePlaceholder')"
                                inputStyle="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent"
                                v-model:inputValue="form.emergency_phonenumber" @input="clearError" />
                        </div>

                        <!-- Emergency Email -->
                        <div class="md:col-span-2">
                            <label class="block text-sm font-medium text-deepgray mb-2">{{
                                $t('forms.updateForm.emergencyEmail') }}</label>
                            <BaseInput inputType="email"
                                :inputPlaceholder="$t('forms.updateForm.emergencyEmailPlaceholder')"
                                inputStyle="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent"
                                v-model:inputValue="form.emergency_email" @input="clearError" />
                        </div>
                    </div>
                </div>
            </div>



            <!-- Error Display -->
            <div v-if="error" class="p-6 bg-red-50 border-t border-red-200">
                <p class="text-red-800">{{ error }}</p>
            </div>

            <!-- Submit Section -->
            <div class="px-6 py-4 bg-gray-50 flex justify-end gap-3">
                <BaseButton buttonType="button"
                    buttonStyle="px-4 py-2 border border-gray-300 rounded-md text-deepgray hover:bg-gray-50 transition-colors cursor-pointer"
                    @click="loadProfile">
                    <template #buttonLabel>{{ $t('forms.updateForm.reset') }}</template>
                </BaseButton>

                <BaseButton buttonType="button"
                    buttonStyle="bg-blue text-white px-6 py-2 rounded-md hover:bg-gray transition-colors cursor-pointer disabled:opacity-50"
                    :disabled="isLoading" @click="updateProfile">
                    <template #buttonLabel>
                        <span v-if="isLoading">
                            {{ $t('forms.updateForm.updating') }}
                        </span>
                        <span v-else>{{ $t('forms.updateForm.update') }}</span>
                    </template>
                </BaseButton>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import fetchWithCookies from '@/utils/fetchWrapper'
import { useMemberStore } from '@/stores/MemberData'
import { formatFileSize, uploadFileWithProgress } from '@/utils/fileUpload'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'

const baseUrl = `${import.meta.env.VITE_API_URL}/members`
const profilePictureUploadUrl = `${baseUrl}/upload-profile-picture`
const memberData = useMemberStore()
const { t } = useI18n()

const form = ref({
    member_name: '',
    email: '',
    first_telephone_line: '',
    second_telephone_line: '',
    first_address_line: '',
    second_address_line: '',
    city: '',
    country: '',
    emergency_contact: '',
    emergency_email: '',
    emergency_phonenumber: '',
    telegram_contact: '',
    profile_picture: '',
    profile_picture_url: ''
})

const selectedPicture = ref(null)
const profilePictureUrl = ref('')
const pictureUploadProgress = ref(0)
const pictureDragOver = ref(false)
const pictureFileInput = ref(null)
const isLoading = ref(false)
const isSuccess = ref(false)
const error = ref('')

const clearError = () => {
    error.value = ''
}

// Load current profile data
const loadProfile = async () => {
    try {
        isLoading.value = true

        // Update form with current profile data
        form.value = {
            member_name: memberData.member.member_name || '',
            email: memberData.member.email || '',
            first_telephone_line: memberData.member.first_telephone_line || '',
            second_telephone_line: memberData.member.second_telephone_line || '',
            first_address_line: memberData.member.first_address_line || '',
            second_address_line: memberData.member.second_address_line || '',
            city: memberData.member.city || '',
            country: memberData.member.country || '',
            emergency_contact: memberData.member.emergency_contact || '',
            emergency_email: memberData.member.emergency_email || '',
            emergency_phonenumber: memberData.member.emergency_phonenumber || '',
            telegram_contact: memberData.member.telegram_contact || ''
        }

        profilePictureUrl.value = memberData.member.profile_id_url || ''
    } catch (err) {
        error.value = 'Failed to load profile data'
        console.error('Error loading profile:', err)
    } finally {
        isLoading.value = false
    }
}

// Profile picture handling functions
const handlePictureFileSelect = (event) => {
    const file = event.target.files[0]
    if (file) {
        validateAndSetPicture(file)
    }
}

const handlePictureFileDrop = (event) => {
    pictureDragOver.value = false
    const file = event.dataTransfer.files[0]
    if (file) {
        validateAndSetPicture(file)
    }
}

const validateAndSetPicture = (file) => {
    // Custom validation for images
    const allowedTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/gif",
        "image/webp"
    ]
    const maxSize = 5 * 1024 * 1024 // 5MB

    if (!allowedTypes.includes(file.type)) {
        error.value = t("forms.updateForm.errorImageType")
        return
    }

    if (file.size > maxSize) {
        error.value = t("forms.updateForm.errorImageSize")
        return
    }

    selectedPicture.value = file
    clearError()
}

const removePicture = () => {
    selectedPicture.value = null
    pictureUploadProgress.value = 0
    if (pictureFileInput.value) {
        pictureFileInput.value.value = ''
    }
}

// Upload picture to S3
const uploadPictureToS3 = async (file) => {
    try {
        const fileUrl = await uploadFileWithProgress(
            file,
            (progress) => {
                pictureUploadProgress.value = progress
            },
            profilePictureUploadUrl
        )
        return fileUrl
    } catch (uploadError) {
        throw new Error(`Profile picture upload failed: ${uploadError.message}`)
    }
}

// Update profile
const updateProfile = async () => {
    isLoading.value = true
    error.value = ''
    isSuccess.value = false

    try {
        let profilePictureUrl = form.value.profile_picture

        // Upload new profile picture if selected
        if (selectedPicture.value) {
            profilePictureUrl = await uploadPictureToS3(selectedPicture.value)
        }

        // Update profile data
        const updateData = {
            ...form.value,
            profile_id: profilePictureUrl
        }

        await fetchWithCookies(`${baseUrl}`, 'PATCH', updateData)

        isSuccess.value = true

        // Reset picture selection
        selectedPicture.value = null
        pictureUploadProgress.value = 0
        if (pictureFileInput.value) {
            pictureFileInput.value.value = ''
        }

        // Reload profile to get updated data
        setTimeout(() => {
            loadProfile()
            isSuccess.value = false
        }, 9000)

    } catch (err) {
        error.value = err.message || 'Failed to update profile'
        pictureUploadProgress.value = 0
    } finally {
        isLoading.value = false
    }
}

// Load profile on component mount
onMounted(() => {
    loadProfile()
})
</script>