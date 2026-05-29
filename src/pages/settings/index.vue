<template><view class="set-page safe-bottom"><wa-nav-bar title="我的"></wa-nav-bar><view class="set-user"><view class="set-avatar">放</view><view class="set-info"><view class="set-name">放哪了</view><view class="set-desc">个人物品收纳管理</view></view></view><view class="set-card"><view class="set-line"><text>总物品数</text><text>{{ stats.totalCount }}</text></view><view class="set-line"><text>即将过期</text><text>{{ stats.expiringCount }}</text></view><view class="set-line"><text>常用物品</text><text>{{ stats.commonCount }}</text></view></view><view class="set-card"><view class="set-line"><text>分类管理</text><text>已启用</text></view><view class="set-line"><text>位置管理</text><text>已启用</text></view><view class="set-line"><text>数据备份</text><text>待扩展</text></view><view class="set-line"><text>到期提醒</text><text>待扩展</text></view></view><view class="set-privacy">隐私说明：物品数据仅用于个人收纳管理，云数据库需要配置仅创建者可读写规则。</view></view></template>
<script setup lang="ts">
import { ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { getItemStats } from '@/api/item';
import type { ItemStats } from '@/interface/item';
const stats = ref<ItemStats>({ totalCount: 0, expiringCount: 0, commonCount: 0 });
/** 加载设置页统计数据。 */
async function loadStats() { stats.value = await getItemStats(); }
onShow(loadStats);
</script>
<style lang="less" scoped src="./index.less"></style>
