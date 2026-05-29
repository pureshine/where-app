export interface MetaOption {
  _id?: string;
  id: string;
  name: string;
  icon: string;
  color: string;
  sort: number;
  isDefault: boolean;
  createdAt?: number;
  updatedAt?: number;
}

export interface ManageGroup {
  title: string;
  type: 'category' | 'location';
  list: MetaOption[];
}
