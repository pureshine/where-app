<template><view class="item-card" @tap="handleOpen"><image class="item-card-img" :src="item.imageUrl" mode="aspectFill" v-if="item.imageUrl"></image><view class="item-card-icon" v-else>{{ item.categoryName.slice(0, 1) }}</view><view class="item-card-main"><view class="item-card-head"><text class="item-card-name">{{ item.name }}</text><text class="item-card-tag" v-if="item.isCommon">常用</text></view><view class="item-card-desc">{{ item.locationName }} · {{ item.count }}{{ item.unit }}</view><view class="item-card-foot"><text class="item-card-type">{{ item.categoryName }}</text><text :class="['item-card-state', expireClass]">{{ expireText }}</text></view></view></view></template>
<script setup lang="ts">
import { computed } from 'vue';
import type { ItemRecord } from '@/interface/item';
import { getExpireState } from '@/utils/date';
interface Props { item: ItemRecord }
const props = defineProps<Props>();
const expireInfo = computed(() => getExpireState(props.item.expireDate));
const expireText = computed(() => expireInfo.value.text);
const expireClass = computed(() => `state-${expireInfo.value.status}`);
/** 打开物品详情页。 */
function handleOpen() { uni.navigateTo({ url: `/pages/item-detail/index?id=${props.item._id}` }); }
</script>
<style lang="less" scoped src="./index.less"></style>
