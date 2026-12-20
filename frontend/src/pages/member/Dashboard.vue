<template>
    <main class="p-7">
        <!--Account Summary-->
        <section class="mb-14">
            <h1 class="text-black font-medium text-3xl mb-4">{{ $t('dashboard.main.accountSummary') }}</h1>
            <div class="flex flex-col md:flex-row gap-3 md:gap-5">
                <Card :cardContent="formatAmount(memberData.member.balance)" :cardLabel="$t('dashboard.main.accountBalance')"
                    bgColor="bg-gray" textColor="text-white" />

                <Card cardContent="0" :cardLabel="$t('dashboard.main.loanTotal')" bgColor="bg-blue shadow-lg" textColor="text-black" />
                <Card cardContent="0" :cardLabel="$t('dashboard.main.balance')" bgColor="bg-black shadow-lg" textColor="text-white" />
            </div>
        </section>

        <section>
            <div class="block md:flex justify-between items-center mb-4">
                <h1 class="text-black font-medium text-3xl">{{ $t('dashboard.main.recentTransactions') }}</h1>

                <!-- Time period selector -->
                <div class="flex items-center space-x-2">
                    <label for="timePeriod" class="text-xs md:text-sm font-medium text-gray-700">{{ $t('dashboard.main.showTransactions') }}</label>
                    <select id="timePeriod" v-model="selectedTimePeriod"
                        class="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm">
                        <option value="7">{{ $t('dashboard.main.period.last7Days') }}</option>
                        <option value="30">{{ $t('dashboard.main.period.last30Days') }}</option>
                        <option value="90">{{ $t('dashboard.main.period.last3Months') }}</option>
                        <option value="180">{{ $t('dashboard.main.period.last6Months') }}</option>
                        <option value="365">{{ $t('dashboard.main.period.lastYear') }}</option>
                        <option value="all">{{ $t('dashboard.main.period.allTime') }}</option>
                    </select>
                </div>
            </div>

            <!--Skeleton screen for loading-->
            <div v-if="loading">
                <TableSkeleton />
            </div>

            <!--Table section-->
            <div v-else>
                <div v-if="!filteredTransactions || filteredTransactions.length === 0">
                    <div class="text-center py-8">
                        <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <h3 class="mt-2 text-sm font-medium text-gray-900">{{ $t('dashboard.main.noTransactions') }}</h3>
                        <p class="mt-1 text-sm text-gray-500">
                            {{ $t('dashboard.main.nothingFound', { period: $t(getTimePeriodLabel()) }) }}
                        </p>
                        <p class="text-xs text-gray-400 mt-2">
                            {{ $t('dashboard.main.selectTimePeriod') }}
                        </p>
                    </div>
                </div>

                <div v-else>
                    <!-- Transaction summary -->
                    <div class="bg-gray-50 rounded-lg p-4 mb-4">
                        <div class="flex justify-between items-center text-sm">
                            <span class="text-gray-600">
                               

                                {{ $t('dashboard.main.transactionsFound', { totalTransactions: filteredTransactions.length , period: $t(getTimePeriodLabel()) }) }}
                            </span>
                            <span class="font-medium text-gray-900" v-if="transactionTotal !== 0">
                                Total: {{ formatAmount(Math.abs(transactionTotal)) }} FCFA
                                <span :class="transactionTotal >= 0 ? 'text-green-600' : 'text-red-600'"
                                    class="text-xs ml-1">
                                    ({{ transactionTotal >= 0 ? 'Credit' : 'Debit' }})
                                </span>
                            </span>
                        </div>
                    </div>

                    <!--Transactions table-->
                    <BaseTable :columns="tableColumns" :rows="paginatedTransactions">
                        <template #tableData="{ rows }">
                            <tr v-for="row in rows" :key="row.key">
                                <template v-for="column in tableColumns" :key="column.key">
                                    <td v-if="column.key === 'Open Amount'">{{ formatAmount(row[column.key]) }}</td>
                                    <td v-else-if="column.key === 'Posting Date'">{{ formatDate(row[column.key]) }}</td>
                                    <td v-else class="px-3 py-2 whitespace-nowrap">{{ row[column.key] }}</td>
                                </template>
                            </tr>
                        </template>
                    </BaseTable>

                    <!-- Pagination for transactions -->
                    <div class="flex justify-center mt-4" v-if="totalPages > 1">
                        <BasePagination :currentPage="currentTransactionPage" :totalPages="totalPages"
                            @page-changed="handleTransactionPageChange" />
                    </div>
                </div>
            </div>
        </section>
    </main>
</template>

<script setup>
import Card from '@/components/base/BaseCard.vue';
import BaseTable from '@/components/base/BaseTable.vue';
import BasePagination from '@/components/base/BasePagination.vue';
import tableConfig from '@/config/tableConfig';
import fetchWithCookies from '../../utils/fetchWrapper';
import { useAuthStore } from '@/stores/UserAuth';
import { useMemberStore } from '@/stores/MemberData';
import { onMounted, ref, computed, watch } from 'vue';
import TableSkeleton from '@/components/skeleton/TableSkeleton.vue';
import formatAmount from '@/utils/formatAmount';
import formatDate from '@/utils/formatDate';

const tableColumns = tableConfig.transactionTable.columns
const memberTransaction = ref(null)
const memberData = useMemberStore()
const error = ref(null)
const baseUrl = `${import.meta.env.VITE_API_URL}/members`;
const auth = useAuthStore()
const loading = ref(true)

// Pagination states
const currentTransactionPage = ref(1)
const itemsPerPage = 10
const selectedTimePeriod = ref('30') // Default to 30 days

// Filter transactions based on selected time period
const filteredTransactions = computed(() => {
    if (!memberTransaction.value || !Array.isArray(memberTransaction.value)) return []

    let filteredData = memberTransaction.value

    if (selectedTimePeriod.value !== 'all') {
        const daysAgo = parseInt(selectedTimePeriod.value)
        const cutoffDate = new Date()
        cutoffDate.setDate(cutoffDate.getDate() - daysAgo)

        filteredData = memberTransaction.value.filter(transaction => {
            const postingDate = new Date(transaction['Posting Date'])
            return postingDate >= cutoffDate
        })
    }

    // Sort by date, newest first
    return filteredData.sort((a, b) => new Date(b['Posting Date']) - new Date(a['Posting Date']))
})

// Paginated transactions
const paginatedTransactions = computed(() => {
    const start = (currentTransactionPage.value - 1) * itemsPerPage
    const end = start + itemsPerPage
    return filteredTransactions.value.slice(start, end)
})

// Total pages
const totalPages = computed(() => {
    return Math.ceil(filteredTransactions.value.length / itemsPerPage)
})

// Calculate total transaction amount for the filtered period
const transactionTotal = computed(() => {
    return filteredTransactions.value.reduce((total, transaction) => {
        const amount = parseFloat(transaction['Open Amount']) || 0
        return total + amount
    }, 0)
})

const handleTransactionPageChange = (page) => {
    currentTransactionPage.value = page
}

// Helper function to get readable time period label
const getTimePeriodLabel = () => {
    switch (selectedTimePeriod.value) {
        case '7': return 'dashboard.main.period.last7Days'
        case '30': return 'dashboard.main.period.last30Days'
        case '90': return 'dashboard.main.period.last3Months'
        case '180': return 'dashboard.main.period.last6Months'
        case '365': return 'dashboard.main.period.lastYear'
        case 'all': return 'dashboard.main.period.allTime'
        default: return 'dashboard.main.period.last30Days'
    }
}

// Reset to first page when time period changes
watch(selectedTimePeriod, () => {
    currentTransactionPage.value = 1
})

const fetchMemberTransactions = async () => {
    if (auth.isAuthenticated && auth.user.memberId) {
        loading.value = true
        try {
            const res = await fetchWithCookies(`${baseUrl}/transaction-summary/${auth.user.memberId}`)
            memberTransaction.value = res
        } catch (err) {
            error.value = err.message
        } finally {
            loading.value = false
        }
    }
}

onMounted(() => {
    fetchMemberTransactions()
})
</script>