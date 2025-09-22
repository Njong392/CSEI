<template>
    <nav class="flex justify-between items-center p-4 lg:p-8 shadow-lg bg-white" v-if="memberData.member">
        <!--Welcome message-->
        <h1 class="text-2xl lg:text-4xl font-medium text-gray-800">{{ $t('dashboard.navbar.welcome', { member: memberData.member.member_name.split(' ')[0] })  }}</h1>
    </nav>
  
</template>

<script setup>
import { useMemberStore } from '@/stores/MemberData';

const memberData = useMemberStore()

</script>