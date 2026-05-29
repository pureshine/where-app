<template><view class="home-page safe-bottom"><wa-nav-bar title="放哪了"></wa-nav-bar><view class="home-hero"><view class="home-hero-sub">今天要找什么？</view><view class="home-hero-title">把家里的每件物品，都放回记忆里</view><view class="home-search"><text class="home-search-icon">⌕</text><input class="home-search-input" v-model="keyword" placeholder="搜索物品、位置、标签" confirm-type="search" @confirm="handleSearch" /></view></view><view class="home-stat"><view class="home-stat-item"><text class="home-stat-num">{{ itemStore.stats.totalCount }}</text><text class="home-stat-label">总物品</text></view><view class="home-stat-item"><text class="home-stat-num warn">{{ itemStore.stats.expiringCount }}</text><text class="home-stat-label">即将过期</text></view><view class="home-stat-item"><text class="home-stat-num good">{{ itemStore.stats.commonCount }}</text><text class="home-stat-label">常用</text></view></view><scroll-view class="home-tabs" scroll-x><view :class="['home-tab-item', !itemStore.query.categoryId ? 'active' : '']" @tap="handleCategory('')">全部</view><view :class="['home-tab-item', itemStore.query.categoryId === item.id ? 'active' : '']" v-for="item in categories" :key="item.id" @tap="handleCategory(item.id)">{{ item.name }}</view></scroll-view><view class="home-sort"><view :class="['home-sort-item', itemStore.query.sortKey === item.id ? 'active' : '']" v-for="item in sortList" :key="item.id" @tap="handleSort(item.id)">{{ item.name }}</view></view><view class="home-list" v-if="itemStore.list.length"><wa-item-card v-for="item in itemStore.list" :key="item._id" :item="item"></wa-item-card><view class="home-more">{{ itemStore.hasMore ? '上拉加载更多' : '已经到底了' }}</view></view><wa-empty-box v-else title="还没有物品" desc="先添加一件常找不到的小东西吧" button-text="添加物品" @tap="goEdit"></wa-empty-box><view class="home-add" @tap="goEdit">＋</view></view></template>
<script setup lang="ts">
import { ref } from 'vue';
import { onLoad, onReachBottom, onShow } from '@dcloudio/uni-app';
import { getCategoryList } from '@/api/item';
import { SORT_LIST } from '@/constants/meta';
import type { MetaOption } from '@/interface/meta';
import { useItemStore } from '@/stores/item';
const itemStore = useItemStore();
const keyword = ref('');
const categories = ref<MetaOption[]>([]);
const sortList = SORT_LIST;
/** 初始化首页数据。 */
async function initPage() { categories.value = await getCategoryList(); await itemStore.refreshStats(); await itemStore.refreshList(); }
/** 执行关键词搜索。 */
async function handleSearch() { await itemStore.updateQuery({ keyword: keyword.value }); }
/** 切换分类筛选。 */
async function handleCategory(categoryId: string) { await itemStore.updateQuery({ categoryId }); }
/** 切换排序方式。 */
async function handleSort(sortKey: string) { await itemStore.updateQuery({ sortKey }); }
/** 进入新增页。 */
function goEdit() { uni.navigateTo({ url: '/pages/item-edit/index' }); }
onLoad(initPage);
onShow(() => itemStore.refreshStats());
onReachBottom(() => { if (itemStore.hasMore) itemStore.loadList({ mode: 'more' }); });
</script>
<style lang="less" scoped src="./index.less"></style>
