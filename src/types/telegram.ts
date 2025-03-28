export interface Telegram {
  id: number;
  name: string;
  proxy: string;
  remark: string;
  update_at: string;
  status: number; // 0: 正常，1: 已删除
}
