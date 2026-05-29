export interface ItemRecord {
  _id?: string;
  openid?: string;
  name: string;
  categoryId: string;
  categoryName: string;
  locationId: string;
  locationName: string;
  count: number;
  unit: string;
  imageUrl: string;
  buyDate: string;
  expireDate: string;
  note: string;
  tags: string[];
  isCommon: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface ItemQuery {
  keyword: string;
  categoryId: string;
  locationId: string;
  sortKey: string;
  page: number;
  pageSize: number;
}

export interface ItemForm {
  _id?: string;
  name: string;
  categoryId: string;
  locationId: string;
  count: number;
  unit: string;
  imageUrl: string;
  buyDate: string;
  expireDate: string;
  note: string;
  tagsText: string;
  isCommon: boolean;
}

export interface ItemStats {
  totalCount: number;
  expiringCount: number;
  commonCount: number;
}
