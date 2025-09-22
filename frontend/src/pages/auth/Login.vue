<template>

    <div class="mx-auto max-w-screen-xl px-4 py-16 sm:px-6 lg:px-8 font-poppins">
        <div class="mx-auto max-w-lg">
            <h1 class="text-center text-2xl font-bold text-blue sm:text-3xl">
                {{ $t('login.welcome') }}
            </h1>

            <p class="mx-auto mt-4 max-w-md text-center text-deepgray">
                {{ $t('login.greeting') }}
            </p>

            <form @submit="handleSubmit" class="mb-0 mt-6 space-y-4 rounded-lg p-4 shadow-lg sm:p-6 lg:p-8">
                <p class="text-center text-lg font-medium text-deepgray">
                    {{ $t('login.message') }}
                </p>


                <div>
                    <label htmlFor="unique code" class="sr-only">
                        {{ $t('login.codeLabel') }}
                    </label>

                    <div class="relative">
                        <BaseInput inputType="text"
                            inputStyle="w-full rounded-lg border-gray-200 p-4 pe-12 text-sm shadow-sm"
                            :inputPlaceholder="$t('login.userPlaceholder')" v-model:inputValue="memberId"
                            @input="() => {isFieldMissing = false; auth.error = null}" />
                    </div>
                </div>

                <div>
                    <label htmlFor="password" class="sr-only">
                        {{ $t('login.passwordLabel') }}
                    </label>

                    <div class="relative">
                        <BaseInput inputType="password"
                            inputStyle="w-full rounded-lg border-gray-200 p-4 pe-12 text-sm shadow-sm"
                            :inputPlaceholder="$t('login.passwordPlaceholder')" v-model:inputValue="password"
                            @input="isFieldMissing = false; auth.error = null" />
                    </div>
                </div>

                <p class="text-red-400 text-sm" v-if="isFieldMissing">{{ $t('login.emptyFields') }}</p>
                <p class="text-red-400 text-sm" v-if="auth.error">{{ auth.error }}</p>
                <BaseButton buttonType="submit" buttonStyle="block w-full rounded-lg bg-blue px-5 py-3 text-sm font-medium text-snow
                disabled:opacity-50 cursor-pointer" :disabled="auth.isLoading">
                    <template #buttonLabel>
                        {{ $t('login.loginPrompt') }}
                    </template>
                </BaseButton>

                <RouterLink to="/request-reset" class="text-center text-sm text-blue">
                    {{ $t('login.forgotPassword') }}
                </RouterLink>
            </form>
        </div>
    </div>
</template>

<script setup>
import BaseInput from '@/components/base/BaseInput.vue';
import checkRequiredFields from '../../utils/validation';
import pageConfig from '@/config/pageConfig';
import BaseButton from '@/components/base/BaseButton.vue';
import { ref } from 'vue';
import { useAuthStore } from '@/stores/UserAuth';
import { RouterLink } from 'vue-router';

const memberId = ref('')
const password = ref('')
const requiredFields = pageConfig.loginRequiredFields
const isFieldMissing = ref(false)
const auth = useAuthStore()

const handleSubmit = async (e) => {
    e.preventDefault()

    const body = {
        memberId: memberId.value,
        password: password.value
    }
    const missing = checkRequiredFields(body, requiredFields)
    if (missing.length > 0) {
        isFieldMissing.value = true;
        return;
    } else{
        await auth.login(body)
        
    }
}

</script>