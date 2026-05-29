import { getCloudDb } from '@/api/fetch';
import { DEFAULT_CATEGORIES, DEFAULT_LOCATIONS } from '@/constants/meta';
import type { ItemForm, ItemQuery, ItemRecord, ItemStats } from '@/interface/item';
import type { MetaOption } from '@/interface/meta';
import { formatDate, getRemainDays } from '@/utils/date';

const ITEM_TABLE = 'items';
const CATEGORY_TABLE = 'categories';
const LOCATION_TABLE = 'locations';

/**
 * 将表单转换为可保存的物品记录。
 * @param form 表单数据
 * @param metaOptions 分类与位置选项
 * @returns 物品记录
 */
function buildItemData(form: ItemForm, metaOptions: { categories: MetaOption[]; locations: MetaOption[] }) {
  const category = metaOptions.categories.find((item) => item.id === form.categoryId);
  const location = metaOptions.locations.find((item) => item.id === form.locationId);
  return { name: form.name.trim(), categoryId: form.categoryId, categoryName: category?.name || '未分类', locationId: form.locationId, locationName: location?.name || '未设置', count: Number(form.count), unit: form.unit || '件', imageUrl: form.imageUrl, buyDate: form.buyDate, expireDate: form.expireDate, note: form.note.trim(), tags: form.tagsText.split(/[,，\s]+/).filter(Boolean), isCommon: form.isCommon, updatedAt: Date.now() };
}

/**
 * 获取默认和自定义分类。
 * @returns 分类列表
 */
export async function getCategoryList() {
  const result = await getCloudDb().collection(CATEGORY_TABLE).orderBy('sort', 'asc').get();
  return [...DEFAULT_CATEGORIES, ...((result.result.data || []) as MetaOption[])];
}

/**
 * 获取默认和自定义位置。
 * @returns 位置列表
 */
export async function getLocationList() {
  const result = await getCloudDb().collection(LOCATION_TABLE).orderBy('sort', 'asc').get();
  return [...DEFAULT_LOCATIONS, ...((result.result.data || []) as MetaOption[])];
}

/**
 * 查询物品列表。
 * @param query 查询条件
 * @returns 物品分页列表
 */
export async function getItemList(query: ItemQuery) {
  const skipCount = (query.page - 1) * query.pageSize;
  const orderKey = query.sortKey === 'created' ? 'createdAt' : 'updatedAt';
  const result = await getCloudDb().collection(ITEM_TABLE).orderBy(orderKey, 'desc').skip(skipCount).limit(query.pageSize).get();
  let list = (result.result.data || []) as ItemRecord[];
  if (query.categoryId) list = list.filter((item) => item.categoryId === query.categoryId);
  if (query.locationId) list = list.filter((item) => item.locationId === query.locationId);
  if (query.keyword.trim()) {
    const keyword = query.keyword.trim().toLowerCase();
    list = list.filter((item) => [item.name, item.categoryName, item.locationName, item.note, ...item.tags].some((text) => text.toLowerCase().includes(keyword)));
  }
  if (query.sortKey === 'expire') list = list.filter((item) => Number(getRemainDays(item.expireDate)) <= 30).sort((a, b) => Number(getRemainDays(a.expireDate)) - Number(getRemainDays(b.expireDate)));
  if (query.sortKey === 'common') list = list.sort((a, b) => Number(b.isCommon) - Number(a.isCommon));
  return { list, hasMore: list.length === query.pageSize, total: list.length };
}

/**
 * 获取单个物品详情。
 * @param id 物品 ID
 * @returns 物品详情
 */
export async function getItemDetail(id: string) {
  const result = await getCloudDb().collection(ITEM_TABLE).doc(id).get();
  return (result.result.data as ItemRecord[])[0];
}

/**
 * 保存物品数据。
 * @param form 表单数据
 * @returns 保存后的 ID
 */
export async function saveItem(form: ItemForm) {
  const data = buildItemData(form, { categories: await getCategoryList(), locations: await getLocationList() });
  if (form._id) {
    await getCloudDb().collection(ITEM_TABLE).doc(form._id).update(data);
    return form._id;
  }
  const result = await getCloudDb().collection(ITEM_TABLE).add({ ...data, createdAt: Date.now(), buyDate: data.buyDate || formatDate() });
  return result.result.id;
}

/**
 * 删除物品。
 * @param id 物品 ID
 */
export async function deleteItem(id: string) {
  await getCloudDb().collection(ITEM_TABLE).doc(id).remove();
}

/**
 * 统计物品数据。
 * @returns 数据统计
 */
export async function getItemStats(): Promise<ItemStats> {
  const result = await getItemList({ keyword: '', categoryId: '', locationId: '', sortKey: 'updated', page: 1, pageSize: 1000 });
  return { totalCount: result.list.length, expiringCount: result.list.filter((item) => Number(getRemainDays(item.expireDate)) <= 30).length, commonCount: result.list.filter((item) => item.isCommon).length };
}

/**
 * 上传物品图片。
 * @param filePath 本地文件路径
 * @returns 云文件地址
 */
export async function uploadItemImage(filePath: string) {
  const extName = filePath.split('.').pop() || 'jpg';
  const cloudPath = `items/${Date.now()}-${Math.random().toString(36).slice(2)}.${extName}`;
  const result = await uniCloud.uploadFile({ filePath, cloudPath });
  return result.fileID;
}
