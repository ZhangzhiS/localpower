export interface Scripts {
  id: number;
  name: string;
  url: string;
  account_num: number;
  status: number; // 0: 正常，1: 已删除
  update_at: string;
  create_at: string;
}
