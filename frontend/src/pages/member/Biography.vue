<template>
    <main class="mt-4 p-4">
        <h1 class="text-black font-medium text-3xl mb-4">{{ $t('tables.biographyTable.title') }}</h1>
        <BiographyRibbon :currentViewIndex="currentViewIndex" :tableViews="tableViews" :onToggleView="toggleView"
            :searchQuery="searchQuery" @update:searchQuery="handleSearch" />

        <div>
            <component :is="currentViewComponent" :columns="tableColumns" :rows="paginatedRows" class="mt-7">
                <template v-if="currentViewIndex === 0" #tableData="{ rows }">
                    <tr v-for="member in rows" :key="member.memberId" class="hover:bg-gray-50 cursor-pointer">
                        <td class="px-3 py-4 whitespace-nowrap">
                            <div class="font-medium text-deepgray">{{ member.memberName }}</div>
                        </td>
                        <td class="px-3 py-4 whitespace-nowrap text-sm text-lightgray">
                            {{ member.memberId }}
                        </td>
                        <td class="px-3 py-4 whitespace-nowrap text-sm text-lightgray">
                            {{ member.firstTelephoneLine }}
                        </td>
                        <td class="px-3 py-4 whitespace-nowrap text-sm">
                            <span class="font-medium">{{ member.accountBalance }}</span>
                            <span class="text-xs text-gray"> FCFA</span>
                        </td>
                    </tr>
                </template>
            </component>
        </div>

        <!-- Pagination - show for all views -->
        <div class="flex justify-center mt-6" v-if="totalPages > 1">
            <BasePagination :currentPage="currentPage" :totalPages="totalPages" @page-changed="handlePageChange" />
        </div>

        <!-- Results summary -->
        <div class="flex justify-center mt-2 text-sm text-gray-600" v-if="filteredRows.length > 0">
            Showing {{ startIndex + 1 }}-{{ Math.min(endIndex, filteredRows.length) }} of {{ filteredRows.length }}
            members
        </div>
    </main>
</template>

<script setup>
import BaseTable from '@/components/base/BaseTable.vue';
import tableConfig from '@/config/tableConfig';
import BasePagination from '@/components/base/BasePagination.vue';
import BiographyRibbon from '@/components/layout/BiographyRibbon.vue';
import { useAuthStore } from '@/stores/UserAuth';
import fetchWithCookies from '@/utils/fetchWrapper';
import { onMounted, ref, computed, watch } from 'vue';
import formatAmount from '@/utils/formatAmount';
import pageConfig from '@/config/pageConfig';
import Tiles from '@/components/layout/Tiles.vue';
import TallTiles from '@/components/layout/TallTiles.vue';

const tableColumns = tableConfig.memberTable.columns
const error = ref(null)
const baseUrl = `${import.meta.env.VITE_API_URL}/members/`
const loading = ref(true)
const auth = useAuthStore()
const tableRows = ref(null)
const tableViews = pageConfig.biographyTableViews
const currentViewIndex = ref(0)
const searchQuery = ref('')

// Pagination states
const currentPage = ref(1)
const itemsPerPage = computed(() => {
    // Different items per page based on view
    switch (currentViewIndex.value) {
        case 0: return 10 // Table view
        case 1: return 12 // Tiles view (3x4 grid)
        case 2: return 8  // Tall tiles view (2x4 grid)
        default: return 10
    }
})

const handleSearch = (query) => {
    searchQuery.value = query
    currentPage.value = 1 // Reset to first page when searching
}

const toggleView = () => {
    currentViewIndex.value = (currentViewIndex.value + 1) % tableViews.length;
    currentPage.value = 1 // Reset to first page when changing view
}

// Watch for view changes and reset page
watch(currentViewIndex, () => {
    currentPage.value = 1
})

const currentViewComponent = computed(() => {
    if (currentViewIndex.value === 0) return BaseTable
    if (currentViewIndex.value === 1) return Tiles
    if (currentViewIndex.value === 2) return TallTiles
    return BaseTable
})

const fetchAllMembers = async () => {
    if (auth.isAuthenticated) {
        loading.value = true
        try {
            const res = await fetchWithCookies(`${baseUrl}`)
            tableRows.value = res.map(member => ({
                memberId: member.member_id,
                memberName: member.member_name,
                firstTelephoneLine: member.first_telephone_line,
                profilePicture: member.profile_id_url,
                accountBalance: formatAmount(member.balance)
            }))
        } catch (err) {
            error.value = err.message
        } finally {
            loading.value = false
        }
    }
}

const filteredRows = computed(() => {
    if (!tableRows.value) return [];
    if (!searchQuery.value) return tableRows.value;
    const query = searchQuery.value.toLowerCase();
    return tableRows.value.filter(member =>
        member.memberName.toLowerCase().includes(query) ||
        member.memberId.toLowerCase().includes(query)
    );
});

// Pagination computed properties
const totalPages = computed(() => {
    return Math.ceil(filteredRows.value.length / itemsPerPage.value)
})

const startIndex = computed(() => {
    return (currentPage.value - 1) * itemsPerPage.value
})

const endIndex = computed(() => {
    return startIndex.value + itemsPerPage.value
})

const paginatedRows = computed(() => {
    return filteredRows.value.slice(startIndex.value, endIndex.value)
})

const handlePageChange = (page) => {
    currentPage.value = page
}

onMounted(() => {
    fetchAllMembers()
})
</script>