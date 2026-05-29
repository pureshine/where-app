<template><view class="nav-bar"><view class="nav-bar-safe"></view><view class="nav-bar-main"><view class="nav-bar-left" @tap="handleBack" v-if="hasBack">‹</view><view class="nav-bar-title">{{ title }}</view><view class="nav-bar-right"><slot name="right"></slot></view></view></view></template>
<script setup lang="ts">
interface Props { title: string; hasBack?: boolean }
const props = withDefaults(defineProps<Props>(), { hasBack: false });
/** 返回上一页。 */
function handleBack() { if (props.hasBack) uni.navigateBack(); }
</script>
<style lang="less" scoped src="./index.less"></style>
