<template>
    <div class="flex items-center space-x-2 bg-gray-50 px-3 py-1 rounded-lg shadow-sm border border-gray-200">
          <span class="text-sm">🌐</span>
          <select id="lang-desktop" :value="modelValue"
          @change="$emit('update:modelValue', $event.target.value)"
            class="bg-transparent border-none outline-none text-sm font-medium text-gray-700 cursor-pointer">
            <option value="en">EN</option>
            <option value="fr">FR</option>
          </select>
        </div>
</template>

<script setup>
defineProps({
    modelValue:{
        type: String
    }
})
defineEmits(['update:modelValue'])
</script>