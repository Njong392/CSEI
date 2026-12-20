<template>
    <nav
        class="flex items-center justify-between md:px-4 md:py-3 bg-white md:border md:border-gray-200 rounded-lg shadow-sm text-sm">
        <!-- Previous button -->
        <button @click="goToPrevious" :disabled="currentPage <= 1"
            class="flex items-center px-3 py-2 text-sm font-medium text-gray-500 bg-white md:border md:border-gray-300 rounded-l-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
            <span class="hidden md:block">Previous</span>
        </button>

        <!-- Page numbers -->
        <div class="flex items-center space-x-1">
            <!-- First page -->
            <button v-if="showFirstPage" @click="goToPage(1)" :class="[
                'px-3 py-2 text-sm font-medium border hover:bg-gray-50',
                currentPage === 1
                    ? 'bg-blue-50 border-blue-500 text-blue-600'
                    : 'bg-white border-gray-300 text-gray-700'
            ]">
                1
            </button>

            <!-- First ellipsis -->
            <span v-if="showFirstEllipsis" class="px-3 py-2 text-gray-500">...</span>

            <!-- Visible page numbers -->
            <button v-for="page in visiblePages" :key="page" @click="goToPage(page)" :class="[
                'px-3 py-2 text-sm font-medium border hover:bg-gray-50',
                currentPage === page
                    ? 'bg-blue-50 border-blue-500 text-blue-600'
                    : 'bg-white border-gray-300 text-gray-700'
            ]">
                {{ page }}
            </button>

            <!-- Second ellipsis -->
            <span v-if="showLastEllipsis" class="px-3 py-2 text-gray-500">...</span>

            <!-- Last page -->
            <button v-if="showLastPage" @click="goToPage(totalPages)" :class="[
                'px-3 py-2 text-sm font-medium border hover:bg-gray-50',
                currentPage === totalPages
                    ? 'bg-blue-50 border-blue-500 text-blue-600'
                    : 'bg-white border-gray-300 text-gray-700'
            ]">
                {{ totalPages }}
            </button>
        </div>

        <!-- Next button -->
        <button @click="goToNext" :disabled="currentPage >= totalPages"
            class="flex items-center px-3 py-2 text-sm font-medium text-gray-500 bg-white md:border md:border-gray-300 rounded-r-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
            <span class="hidden md:block">Next</span>
            <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>

        </button>
    </nav>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    currentPage: {
        type: Number,
        default: 1
    },
    totalPages: {
        type: Number,
        required: true
    },
    maxVisiblePages: {
        type: Number,
        default: 5
    }
})

const emit = defineEmits(['page-changed'])

const visiblePages = computed(() => {
    const pages = []
    const maxVisible = props.maxVisiblePages
    const current = props.currentPage
    const total = props.totalPages

    if (total <= maxVisible) {
        // Show all pages if total is less than max visible
        for (let i = 1; i <= total; i++) {
            pages.push(i)
        }
    } else {
        // Calculate range around current page
        let start = Math.max(2, current - Math.floor(maxVisible / 2))
        let end = Math.min(total - 1, start + maxVisible - 1)

        // Adjust start if we're near the end
        if (end - start < maxVisible - 1) {
            start = Math.max(2, end - maxVisible + 1)
        }

        for (let i = start; i <= end; i++) {
            pages.push(i)
        }
    }

    return pages.filter(page => page > 1 && page < props.totalPages)
})

const showFirstPage = computed(() => {
    return props.totalPages > 1 && (props.currentPage > 3 || props.totalPages <= props.maxVisiblePages)
})

const showLastPage = computed(() => {
    return props.totalPages > 1 && (props.currentPage < props.totalPages - 2 || props.totalPages <= props.maxVisiblePages)
})

const showFirstEllipsis = computed(() => {
    return props.currentPage > 4 && props.totalPages > props.maxVisiblePages
})

const showLastEllipsis = computed(() => {
    return props.currentPage < props.totalPages - 3 && props.totalPages > props.maxVisiblePages
})

const goToPage = (page) => {
    if (page >= 1 && page <= props.totalPages && page !== props.currentPage) {
        emit('page-changed', page)
    }
}

const goToPrevious = () => {
    if (props.currentPage > 1) {
        emit('page-changed', props.currentPage - 1)
    }
}

const goToNext = () => {
    if (props.currentPage < props.totalPages) {
        emit('page-changed', props.currentPage + 1)
    }
}
</script>