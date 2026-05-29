import { defineStore } from 'pinia';
import { PAGE_SIZE } from '@/constants/meta';
import { getItemList, getItemStats } from '@/api/item';
import type { ItemQuery, ItemRecord, ItemStats } from '@/interface/item';

interface ItemState {
  list: ItemRecord[];
  stats: ItemStats;
  query: ItemQuery;
  isLoading: boolean;
  hasMore: boolean;
}

export const useItemStore = defineStore('item', {
  state: (): ItemState => ({ list: [], stats: { totalCount: 0, expiringCount: 0, commonCount: 0 }, query: { keyword: '', categoryId: '', locationId: '', sortKey: 'updated', page: 1, pageSize: PAGE_SIZE }, isLoading: false, hasMore: true }),
  actions: {
    /**
     * 刷新物品列表。
     */
    async refreshList() {
      this.query.page = 1;
      this.hasMore = true;
      await this.loadList({ mode: 'refresh' });
    },
    /**
     * 加载物品列表。
     * @param params 加载模式
     */
    async loadList(params: { mode: 'refresh' | 'more' }) {
      if (this.isLoading) return;
      this.isLoading = true;
      try {
        const result = await getItemList(this.query);
        this.list = params.mode === 'refresh' ? result.list : [...this.list, ...result.list];
        this.hasMore = result.hasMore;
        if (result.hasMore) this.query.page += 1;
      } finally {
        this.isLoading = false;
      }
    },
    /**
     * 更新查询条件并刷新列表。
     * @param patch 查询补丁
     */
    async updateQuery(patch: Partial<ItemQuery>) {
      this.query = { ...this.query, ...patch, page: 1 };
      await this.refreshList();
    },
    /**
     * 刷新统计数据。
     */
    async refreshStats() {
      this.stats = await getItemStats();
    }
  }
});
