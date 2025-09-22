<template>
    <section class="bg-white font-poppins">
        <div class="lg:grid lg:min-h-screen lg:grid-cols-12">
            <aside class="relative block h-16 lg:order-last lg:col-span-5 lg:h-full xl:col-span-6 place-content-end">
                <img src="https://plus.unsplash.com/premium_photo-1681589452911-055f7f058dce?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzd8fGZpbmFuY2V8ZW58MHx8MHx8fDA%3D"
                    alt="" class="absolute inset-0 h-full w-full object-cover" />
            </aside>

            <main aria-label="Main"
                class="flex items-center justify-center px-8 py-8 sm:px-12 lg:col-span-7 lg:px-16 lg:py-12 xl:col-span-6">
                <div class="w-full max-w-2xl">
                    <h1 className="mt-6 text-2xl font-bold text-deepgray sm:text-3xl md:text-4xl">
                        {{ $t('forms.prospectForm.title') }}
                    </h1>

                    <p className="mt-2 leading-relaxed text-lightgray">
                       {{ $t('forms.prospectForm.subtitle') }}
                    </p>

                    <form class="mt-5 grid grid-cols-6 gap-6" @submit="handleSubmit">
                        <p class="col-span-6 text-sm text-red-500 mb-2">
                            {{ $t('forms.prospectForm.requiredNote') }}
                        </p>
                        <template v-for="field in fields" :key="field.model">
                            <div :class="field.class">
                                <label :for="field.model" class="block font-medium text-deepgray">
                                    {{ $t(field.label) }}
                                    <span v-if="field.optional === false"
                                        class="text-red-500 align-super text-xs">*</span>
                                </label>
                                <template v-if="field.type === 'select'">
                                    <select :id="field.model" v-model="form[field.model]"
                                        class="mt-1 w-full border border-gray-400 bg-white text-sm text-deepgray shadow-sm p-2 rounded-sm">
                                        <option value="" disabled>{{ $t('forms.prospectForm.selectAmount') }}</option>
                                        <option v-for="option in field.options" :key="option.value"
                                            :value="option.value">
                                            {{ option.label }}
                                        </option>
                                    </select>
                                </template>
                                <template v-else>
                                    <BaseInput :inputType="field.type" :inputPlaceholder="$t(field.placeholder)"
                                        inputStyle="mt-1 w-full border border-gray-400 bg-white text-sm text-deepgray shadow-sm p-2 rounded-sm"
                                        v-model="form[field.model]" @input="error = ''" />
                                </template>
                            </div>
                        </template>

                        <!--ID Upload-->
                        <div class="col-span-6 md:col-span-3">
                            <label class="block font-medium text-deepgray mb-2">
                                {{ $t('forms.prospectForm.uploadId') }} <span class="text-red-500">*</span>
                            </label>
                            <div class="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue transition-colors cursor-pointer"
                                :class="{ 'border-blue bg-blue-50': idDragOver }" @click="idFileInput.click()"
                                @dragover.prevent="idDragOver = true" @dragleave="idDragOver = false"
                                @drop.prevent="handleIdFileDrop">
                                <input ref="idFileInput" type="file" accept=".pdf,.doc,.docx"
                                    @change="handleIdFileSelect" class="hidden" />

                                <div v-if="!idFile">

                                    <p class="text-lg font-medium text-deepgray">{{ $t('forms.prospectForm.dropOrBrowse') }}
                                    </p>
                                    <p class="text-sm text-lightgray">{{ $t('forms.prospectForm.fileHint') }}</p>
                                </div>

                                <div v-else class="flex items-center justify-center gap-3">

                                    <div>
                                        <p class="font-medium text-deepgray">{{ idFile.name }}</p>
                                        <p class="text-sm text-lightgray">{{ formatFileSize(idFile.size) }}</p>
                                    </div>
                                    <button type="button" @click.stop="removeIdFile"
                                        class="text-red-500 hover:text-red-700 text-xs">
                                        {{ $t('forms.prospectForm.remove') }}
                                    </button>
                                </div>
                            </div>

                            <!-- Upload Progress -->
                            <div v-if="idUploadProgress > 0 && idUploadProgress < 100" class="mt-3">
                                <div class="flex justify-between text-sm text-lightgray mb-1">
                                    <span>{{ $t('forms.prospectForm.uploading') }}</span>
                                    <span>{{ idUploadProgress }}%</span>
                                </div>
                                <div class="w-full bg-gray-200 rounded-full h-2">
                                    <div class="bg-blue h-2 rounded-full transition-all duration-300"
                                        :style="{ width: idUploadProgress + '%' }"></div>
                                </div>
                            </div>
                        </div>

                        <!--Admission Upload-->
                        <div class=" col-span-6 md:col-span-3">
                            <label class="block font-medium text-deepgray mb-2">
                                {{ $t('forms.prospectForm.uploadAdmission') }} <span class="text-red-500">*</span>
                            </label>
                            <div class="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue transition-colors cursor-pointer"
                                :class="{ 'border-blue bg-blue-50': admissionDragOver }"
                                @click="admissionFileInput.click()" @dragover.prevent="admissionDragOver = true"
                                @dragleave="admissionDragOver = false" @drop.prevent="handleAdmissionFileDrop">
                                <input ref="admissionFileInput" type="file" accept=".pdf,.doc,.docx"
                                    @change="handleAdmissionFileSelect" class="hidden" />

                                <div v-if="!admissionFile">

                                    <p class="text-lg font-medium text-deepgray">{{ $t('forms.prospectForm.dropOrBrowse') }}
                                    </p>
                                    <p class="text-sm text-lightgray">{{ $t('forms.prospectForm.fileHint') }}</p>
                                </div>

                                <div v-else class="flex items-center justify-center gap-3">

                                    <div>
                                        <p class="font-medium text-deepgray">{{ admissionFile.name }}</p>
                                        <p class="text-sm text-lightgray">{{ formatFileSize(admissionFile.size) }}</p>
                                    </div>
                                    <button type="button" @click.stop="removeAdmissionFile"
                                        class="text-red-500 hover:text-red-700 text-xs">
                                        {{ $t('forms.prospectForm.remove') }}
                                    </button>
                                </div>
                            </div>

                            <!-- Upload Progress -->
                            <div v-if="admissionUploadProgress > 0 && admissionUploadProgress < 100" class="mt-3">
                                <div class="flex justify-between text-sm text-lightgray mb-1">
                                    <span>{{ $t('forms.prospectForm.uploading') }}</span>
                                    <span>{{ admissionUploadProgress }}%</span>
                                </div>
                                <div class="w-full bg-gray-200 rounded-full h-2">
                                    <div class="bg-blue h-2 rounded-full transition-all duration-300"
                                        :style="{ width: admissionUploadProgress + '%' }"></div>
                                </div>
                            </div>

                        </div>

                        <!-- Checkbox handled separately -->
                        <div class="col-span-6 flex items-center">
                            <input type="checkbox" id="swornStatement" name="swornStatement" class="mr-2"
                                v-model="form.swornStatement" />
                            <label for="swornStatement" class="font-medium">
                                {{ $t('forms.prospectForm.fields.swornStatement') }}
                                <span class="text-red-500 align-super text-xs">*</span>
                            </label>
                        </div>

                        <p class="text-red-500 text-sm mb-2 col-span-6" v-if="error">{{ error }}</p>
                        <p class="text-green-500 text-sm mb-2 col-span-6" v-if="isSuccess">{{ $t('forms.prospectForm.success') }}</p>
                        <div class="col-span-6">
                            <BaseButton
                                buttonStyle="inline-block shrink-0 rounded-md bg-blue px-12 py-3 text-sm font-medium transition cursor-pointer disabled:opacity-50"
                                buttonType="submit" :disabled="isLoading">
                                <template #buttonLabel>
                                    
                                    {{ $t('forms.prospectForm.submit') }}
                                </template>
                            </BaseButton>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    </section>
</template>

<script setup>
import { ref } from 'vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import pageConfig from '@/config/pageConfig'
import checkRequiredFields from '@/utils/validation'
import fetchWithCookies from '@/utils/fetchWrapper'
import { useRoute } from 'vue-router'
import { formatFileSize, validateFile, uploadFileWithProgress } from '@/utils/fileUpload'
import { useI18n } from 'vue-i18n'


const form = ref({
    prospectName: '',
    dateOfBirth: '',
    firstAddressLine: '',
    secondAddressLine: '',
    city: '',
    country: '',
    firstTelephoneLine: '',
    secondTelephoneLine: '',
    email: '',
    emergencyContact: '',
    emergencyEmail: '',
    emergencyPhonenumber: '',
    telegramContact: '',
    monthlyCommitment: null,
    swornStatement: false,
    telegramContact: '',
})

const fields = pageConfig.prospectFormFields
const requiredFields = [
    ...fields.filter(field => field.optional === false).map(field => field.model, 'swornStatement')
]
const error = ref('')
const isLoading = ref(false)
const isSuccess = ref(false)
const baseUrl = `${import.meta.env.VITE_API_URL}/prospects`
const nationalIdUploadUrl = `${import.meta.env.VITE_API_URL}/prospects/upload-national-id`
const admissionFeesUploadUrl = `${import.meta.env.VITE_API_URL}/prospects/upload-admission-fees`
const route = useRoute()
const referrerId = route.query.referralId
const idFile = ref(null)
const admissionFile = ref(null)
const idDragOver = ref(false)
const admissionDragOver = ref(false)
const idFileInput = ref(null)
const admissionFileInput = ref(null)
const idUploadProgress = ref(0)
const admissionUploadProgress = ref(0)
const { t } = useI18n()


const uploadFileToS3 = async (file, uploadUrl, progressCallback) => {
    try {
        const fileUrl = await uploadFileWithProgress(
            file,
            progressCallback,
            uploadUrl
        )
        return fileUrl
    } catch (uploadError) {
        throw new Error(`File upload failed: ${uploadError.message}`)
    }
}

// File handling functions for ID card
const handleIdFileSelect = (event) => {
    const file = event.target.files[0]
    if (file) {
        validateAndSetIdFile(file)
    }
}

const handleIdFileDrop = (event) => {
    idDragOver.value = false
    const file = event.dataTransfer.files[0]
    if (file) {
        validateAndSetIdFile(file)
    }
}

const validateAndSetIdFile = (file) => {
    const validation = validateFile(file)
    if (!validation.isValid) {
        error.value = validation.error
        return
    }
    idFile.value = file
    error.value = ''
}

const removeIdFile = () => {
    idFile.value = null
    if (idFileInput.value) {
        idFileInput.value.value = ''
    }
}

const handleAdmissionFileSelect = (event) => {
    const file = event.target.files[0]
    if (file) {
        validateAndSetAdmissionFile(file)
    }
}

const handleAdmissionFileDrop = (event) => {
    admissionDragOver.value = false
    const file = event.dataTransfer.files[0]
    if (file) {
        validateAndSetAdmissionFile(file)
    }
}

const validateAndSetAdmissionFile = (file) => {
    const validation = validateFile(file)
    if (!validation.isValid) {
        error.value = validation.error
        return
    }
    admissionFile.value = file
    error.value = ''
}

const removeAdmissionFile = () => {
    admissionFile.value = null
    if (admissionFileInput.value) {
        admissionFileInput.value.value = ''
    }
}

const handleSubmit = async (e) => {
    e.preventDefault()
    isLoading.value = true
    error.value = ''
    isSuccess.value = false

    
    try {
        // Validate required fields
        const missing = checkRequiredFields(form.value, requiredFields)
        if (missing.length > 0) {
            error.value = t('forms.prospectForm.errors.required')
            isLoading.value = false
            return
        }

        // Check if required files are uploaded
        if (!idFile.value) {
            error.value = t('forms.prospectForm.errors.idRequired')
            isLoading.value = false
            return
        }

        if (!admissionFile.value) {
            error.value = t('forms.prospectForm.errors.admissionRequired')
            isLoading.value = false
            return
        }

        // Upload files to S3
        let nationalIdUrl = '';
        let admissionFeesUrl = '';
        try {
            nationalIdUrl = await uploadFileToS3(
                idFile.value,
                nationalIdUploadUrl,
                (progress) => { idUploadProgress.value = progress; }
            );
        } catch (uploadError) {
            error.value = `National ID upload failed: ${uploadError.message}`;
            return;
        }

        try {
            admissionFeesUrl = await uploadFileToS3(
                admissionFile.value,
                admissionFeesUploadUrl,
                (progress) => { admissionUploadProgress.value = progress; }
            );
        } catch (uploadError) {
            error.value = `Admission fees upload failed: ${uploadError.message}`;
            return;
        }

        // submit loan application
        try {
            await fetchWithCookies(
                baseUrl,
                "POST",
                {
                    ...form.value,
                    referrerId: referrerId,
                    prospectStatus: 'pending',
                    nationalId: nationalIdUrl,
                    admissionFees: admissionFeesUrl
                },
                { withCredentials: false }
            );
            isSuccess.value = true;
            setTimeout(() => { resetForm(); }, 5000);
        } catch (submitError) {
            error.value = submitError.message;
            
        }
    } catch (err) {
        error.value = err.message
    } finally {
        isLoading.value = false

    }

}

const resetForm = () => {
    form.value = {
        prospectName: '',
        dateOfBirth: '',
        firstAddressLine: '',
        secondAddressLine: '',
        city: '',
        country: '',
        firstTelephoneLine: '',
        secondTelephoneLine: '',
        email: '',
        emergencyContact: '',
        emergencyEmail: '',
        emergencyPhonenumber: '',
        telegramContact: '',
        monthlyCommitment: null,
        swornStatement: false,
    }
    idFile.value = null
    admissionFile.value = null
    idUploadProgress.value = 0
    admissionUploadProgress.value = 0
    if (idFileInput.value) idFileInput.value.value = ''
    if (admissionFileInput.value) admissionFileInput.value.value = ''
}



</script>