<template><view class="manage-page safe-bottom"><wa-nav-bar title="分类位置"></wa-nav-bar><view class="manage-card" v-for="group in groupList" :key="group.type"><view class="manage-title">{{ group.title }}</view><view class="manage-list"><view class="manage-item" v-for="item in group.list" :key="item.id"><view class="manage-icon" :style="{ background: item.color }">{{ item.icon }}</view><text class="manage-name">{{ item.name }}</text></view></view></view><view class="manage-tip">自定义分类和位置能力已预留，正式上线前可继续扩展编辑弹窗。</view></view></template>
<script setup lang="ts">
import { ref } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { getCategoryList, getLocationList } from '@/api/item';
import type { ManageGroup } from '@/interface/meta';
const groupList = ref<ManageGroup[]>([]);
/** 加载分类和位置数据。 */
async function loadGroupList() { groupList.value = [{ title: '物品分类', type: 'category', list: await getCategoryList() }, { title: '存放位置', type: 'location', list: await getLocationList() }]; }
onLoad(loadGroupList);
</script>
<style lang="less" scoped src="./index.less"></style>
