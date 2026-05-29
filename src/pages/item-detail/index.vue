<template><view class="detail-page safe-bottom"><wa-nav-bar title="物品详情" has-back></wa-nav-bar><view class="detail-card" v-if="itemInfo"><image class="detail-img" :src="itemInfo.imageUrl" mode="aspectFill" v-if="itemInfo.imageUrl"></image><view class="detail-cover" v-else>{{ itemInfo.categoryName.slice(0, 1) }}</view><view class="detail-head"><view class="detail-title">{{ itemInfo.name }}</view><view :class="['detail-state', expireInfo.status]">{{ expireInfo.text }}</view></view><view class="detail-grid"><view class="detail-cell"><text class="detail-label">分类</text><text class="detail-value">{{ itemInfo.categoryName }}</text></view><view class="detail-cell"><text class="detail-label">位置</text><text class="detail-value">{{ itemInfo.locationName }}</text></view><view class="detail-cell"><text class="detail-label">数量</text><text class="detail-value">{{ itemInfo.count }}{{ itemInfo.unit }}</text></view><view class="detail-cell"><text class="detail-label">常用</text><text class="detail-value">{{ itemInfo.isCommon ? '是' : '否' }}</text></view></view><view class="detail-note">{{ itemInfo.note || '暂无备注' }}</view></view><view class="detail-actions" v-if="itemInfo"><button class="detail-btn copy" @tap="handleCopy">复制位置</button><button class="detail-btn edit" @tap="handleEdit">编辑</button><button class="detail-btn delete" @tap="handleDelete">删除</button></view></view></template>
<script setup lang="ts">
import { computed, ref } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { deleteItem, getItemDetail } from '@/api/item';
import type { ItemRecord } from '@/interface/item';
import { getExpireState } from '@/utils/date';
import { copyText, showConfirm, showToast } from '@/utils/feedback';
const itemInfo = ref<ItemRecord | null>(null);
const itemId = ref('');
const expireInfo = computed(() => getExpireState(itemInfo.value?.expireDate || ''));
/** 加载物品详情。 */
async function loadDetail() { if (itemId.value) itemInfo.value = await getItemDetail(itemId.value); }
/** 复制物品位置。 */
function handleCopy() { copyText(itemInfo.value?.locationName || ''); }
/** 进入编辑页。 */
function handleEdit() { uni.navigateTo({ url: `/pages/item-edit/index?id=${itemId.value}` }); }
/** 删除当前物品。 */
async function handleDelete() { const ok = await showConfirm('删除后无法恢复，确认删除吗？'); if (!ok) return; await deleteItem(itemId.value); showToast('已删除', 'success'); uni.navigateBack(); }
onLoad((options) => { itemId.value = String(options?.id || ''); loadDetail(); });
</script>
<style lang="less" scoped src="./index.less"></style>
