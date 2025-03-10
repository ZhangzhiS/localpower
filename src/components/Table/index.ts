export interface BasicColumn {
  title: string;
  field: string;
  width?: string | number; // 支持 string 和 number 类型
  minWidth?: string | number; // 新增最小宽度
  maxWidth?: string | number; // 新增最大宽度
  sortable?: boolean;
}
