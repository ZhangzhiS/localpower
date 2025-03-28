import { BasicColumn } from "@/components/Table/index";

export const columns: BasicColumn[] = [
  { title: "Name", field: "name" },
  { title: "Proxy", field: "proxy" },
  { title: "Remark", field: "Remark" },
  { title: "Last Use Time", field: "update_at" },
  { title: "Status", field: "status", maxWidth: 20 },
];
