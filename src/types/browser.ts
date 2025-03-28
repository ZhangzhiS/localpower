export interface Browser {
  id: number;
  name: string;
  proxy: string;
  remark: string;
  status: number; // 0: 正常，1: 已删除
  update_at: string;
  create_at: string;
}
