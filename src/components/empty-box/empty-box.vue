<template><view class="empty-box"><view class="empty-box-icon">{{ icon }}</view><view class="empty-box-title">{{ title }}</view><view class="empty-box-desc">{{ desc }}</view><button class="empty-box-btn" @tap="handleTap" v-if="buttonText">{{ buttonText }}</button></view></template>
<script setup lang="ts">
interface Props { icon?: string; title: string; desc: string; buttonText?: string }
withDefaults(defineProps<Props>(), { icon: '＋', buttonText: '' });
const emit = defineEmits<{ tap: [] }>();
/** 触发空状态按钮事件。 */
function handleTap() { emit('tap'); }
</script>
<style lang="less" scoped src="./index.less"></style>
