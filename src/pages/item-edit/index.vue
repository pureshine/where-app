<template><view class="edit-page safe-bottom"><wa-nav-bar :title="form._id ? '编辑物品' : '新增物品'" has-back></wa-nav-bar><view class="edit-form"><view class="edit-image" @tap="chooseImage"><image class="edit-image-img" :src="form.imageUrl" mode="aspectFill" v-if="form.imageUrl"></image><view class="edit-image-empty" v-else>上传图片</view></view><view class="edit-row"><text class="edit-label">物品名称</text><input class="edit-input" v-model="form.name" placeholder="例如：备用充电器" /></view><view class="edit-row"><text class="edit-label">分类</text><picker class="edit-picker" :range="categories" range-key="name" @change="handleCategory"><view>{{ categoryName }}</view></picker></view><view class="edit-row"><text class="edit-label">位置</text><picker class="edit-picker" :range="locations" range-key="name" @change="handleLocation"><view>{{ locationName }}</view></picker></view><view class="edit-row edit-two"><input class="edit-input" type="number" v-model.number="form.count" placeholder="数量" /><picker class="edit-unit" :range="unitList" @change="handleUnit"><view>{{ form.unit }}</view></picker></view><view class="edit-row"><text class="edit-label">购买日期</text><picker class="edit-picker" mode="date" @change="handleBuyDate"><view>{{ form.buyDate || '选择日期' }}</view></picker></view><view class="edit-row"><text class="edit-label">到期日期</text><picker class="edit-picker" mode="date" @change="handleExpireDate"><view>{{ form.expireDate || '选择日期' }}</view></picker></view><view class="edit-row"><text class="edit-label">标签</text><input class="edit-input" v-model="form.tagsText" placeholder="用空格或逗号分隔" /></view><view class="edit-row"><text class="edit-label">常用</text><switch color="#2F6B5F" :checked="form.isCommon" @change="handleCommon" /></view><view class="edit-note"><textarea class="edit-textarea" v-model="form.note" placeholder="备注购买渠道、型号、注意事项等" /></view></view><button class="edit-save" :loading="isSaving" @tap="handleSave">保存</button></view></template>
<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { getCategoryList, getItemDetail, getLocationList, saveItem, uploadItemImage } from '@/api/item';
import { UNIT_LIST } from '@/constants/meta';
import type { ItemForm } from '@/interface/item';
import type { MetaOption } from '@/interface/meta';
import { formatDate } from '@/utils/date';
import { showToast } from '@/utils/feedback';
import { validateItemForm } from '@/utils/validator';
interface PickerEvent { detail: { value: string | number } }
const unitList = UNIT_LIST; const isSaving = ref(false); const categories = ref<MetaOption[]>([]); const locations = ref<MetaOption[]>([]);
const form = reactive<ItemForm>({ name: '', categoryId: '', locationId: '', count: 1, unit: '件', imageUrl: '', buyDate: formatDate(), expireDate: '', note: '', tagsText: '', isCommon: false });
const categoryName = computed(() => categories.value.find((item) => item.id === form.categoryId)?.name || '请选择分类');
const locationName = computed(() => locations.value.find((item) => item.id === form.locationId)?.name || '请选择位置');
/** 初始化表单数据。 */
async function initForm(id: string) { categories.value = await getCategoryList(); locations.value = await getLocationList(); form.categoryId ||= categories.value[0]?.id || ''; form.locationId ||= locations.value[0]?.id || ''; if (!id) return; const detail = await getItemDetail(id); Object.assign(form, { ...detail, tagsText: detail.tags.join(' ') }); }
/** 选择并上传图片。 */
async function chooseImage() { const result = await uni.chooseImage({ count: 1, sizeType: ['compressed'] }); form.imageUrl = await uploadItemImage(result.tempFilePaths[0]); }
/** 选择分类。 */
function handleCategory(event: PickerEvent) { form.categoryId = categories.value[Number(event.detail.value)]?.id || ''; }
/** 选择位置。 */
function handleLocation(event: PickerEvent) { form.locationId = locations.value[Number(event.detail.value)]?.id || ''; }
/** 选择单位。 */
function handleUnit(event: PickerEvent) { form.unit = unitList[Number(event.detail.value)] || '件'; }
/** 选择购买日期。 */
function handleBuyDate(event: PickerEvent) { form.buyDate = String(event.detail.value); }
/** 选择到期日期。 */
function handleExpireDate(event: PickerEvent) { form.expireDate = String(event.detail.value); }
/** 切换常用状态。 */
function handleCommon(event: Event) { form.isCommon = Boolean((event as unknown as { detail: { value: boolean } }).detail.value); }
/** 保存物品表单。 */
async function handleSave() { const message = validateItemForm(form); if (message) return showToast(message); isSaving.value = true; try { const id = await saveItem(form); showToast('保存成功', 'success'); uni.redirectTo({ url: `/pages/item-detail/index?id=${id}` }); } finally { isSaving.value = false; } }
onLoad((options) => initForm(String(options?.id || '')));
</script>
<style lang="less" scoped src="./index.less"></style>
