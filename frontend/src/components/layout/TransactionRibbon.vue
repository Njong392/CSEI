<template>
            <div class="flex gap-4 items-center justify-between mb-6">
            <BaseInput inputType="text" inputPlaceholder="Search transactions..."
                inputStyle="bg-powder text-sm px-3 py-2 rounded-full shadow-xl outline-none w-1/2" />

            <BasePagination />


        </div>
    
</template>

<script setup>
import BaseInput from '../base/BaseInput.vue';
import BasePagination from '../base/BasePagination.vue';

</script>