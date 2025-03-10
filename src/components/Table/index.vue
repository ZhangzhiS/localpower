<template>
  <div class="table-container">
    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th
              v-for="column in columns"
              :key="column.field"
              class="table-header"
              :style="{
                width: column.width
                  ? typeof column.width === 'number'
                    ? `${column.width}px`
                    : column.width
                  : undefined,
                minWidth: column.minWidth
                  ? typeof column.minWidth === 'number'
                    ? `${column.minWidth}px`
                    : column.minWidth
                  : undefined,
                maxWidth: column.maxWidth
                  ? typeof column.maxWidth === 'number'
                    ? `${column.maxWidth}px`
                    : column.maxWidth
                  : undefined,
              }"
            >
              {{ column.title }}
            </th>
            <th
              v-if="hasActions"
              class="table-header action-header flex justify-center"
            >
              operate
            </th>
          </tr>
        </thead>
        <tbody>
          <template v-if="loading">
            <tr class="loading-row">
              <td :colspan="columns.length + (hasActions ? 1 : 0)">
                <div class="loading-spinner">Loading...</div>
              </td>
            </tr>
          </template>
          <template v-else-if="data.length === 0">
            <tr class="empty-row">
              <td :colspan="columns.length + (hasActions ? 1 : 0)">
                {{ emptyText }}
              </td>
            </tr>
          </template>
          <template v-else>
            <tr
              v-for="row in data"
              :key="row.id"
              class="table-row"
              @click="handleRowClick(row)"
            >
              <td
                v-for="column in columns"
                :key="column.field"
                class="table-cell"
                :style="{
                  width: column.width
                    ? typeof column.width === 'number'
                      ? `${column.width}px`
                      : column.width
                    : undefined,
                  minWidth: column.minWidth
                    ? typeof column.minWidth === 'number'
                      ? `${column.minWidth}px`
                      : column.minWidth
                    : undefined,
                  maxWidth: column.maxWidth
                    ? typeof column.maxWidth === 'number'
                      ? `${column.maxWidth}px`
                      : column.maxWidth
                    : undefined,
                }"
              >
                <template v-if="$slots[`cell-${column.field}`]">
                  <slot
                    :name="`cell-${column.field}`"
                    :value="row[column.field]"
                    :row="row"
                  />
                </template>
                <template v-else>
                  {{ row[column.field] }}
                </template>
              </td>
              <td v-if="hasActions" class="table-cell">
                <div class="flex justify-center space-x-4">
                  <button
                    v-for="action in actions"
                    :key="action.label"
                    type="button"
                    class="action-button flex items-center space-x-1"
                    :style="{ color: action.color || '#dc2626' }"
                    @click.stop="action.onClick(row, $event)"
                  >
                    <template
                      v-if="
                        typeof action.icon === 'object' &&
                        'component' in action.icon
                      "
                    >
                      <component
                        :is="action.icon.component"
                        v-bind="
                          action.icon.props
                            ? typeof action.icon.props === 'function'
                              ? action.icon.props(row)
                              : action.icon.props
                            : {}
                        "
                        class="h-5 w-5"
                        @toggle="action.onClick(row, $event)"
                      />
                    </template>
                    <component
                      v-else-if="action.icon"
                      :is="action.icon"
                      class="h-5 w-5"
                    />
                    <span>{{ action.label }}</span>
                  </button>
                </div>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
      <div v-if="showPagination">
        <slot name="pagination">
          <Pagination :total="totalItems" @page-change="handlePageChange" />
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Component } from "vue";
import Pagination from "./components/pagination.vue";
import { BasicColumn } from ".";

interface IconConfig {
  component: Component;
  props?: Record<string, any> | ((row: any) => Record<string, any>);
}

interface TableAction {
  label: string;
  onClick: (row: any, event: MouseEvent) => void;
  color?: string; // 自定义颜色
  icon?: string | Component | IconConfig; // 图标类名、组件或配置对象
}

const props = defineProps({
  data: {
    type: Array as () => any[],
    required: true,
  },
  columns: {
    type: Array as () => BasicColumn[],
    required: true,
    validator: (value: BasicColumn[]) =>
      value.every((col) => "title" in col && "field" in col),
  },
  actions: {
    type: Array as () => TableAction[],
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
  emptyText: {
    type: String,
    default: "No data available",
  },
  totalItems: {
    type: Number,
    default: 0,
  },
  showPagination: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["row-click", "page-change"]);

const hasActions = computed(() => props.actions.length > 0);

const handleRowClick = (row: any) => {
  emit("row-click", row);
};

const handlePageChange = (page: number) => {
  emit("page-change", page);
};
</script>

<style>
@reference "tailwindcss";

.table-container {
  @apply px-4 py-4 -mx-4 overflow-x-auto;

  @media (min-width: 640px) {
    @apply -mx-8 px-8;
  }
}

.table-wrapper {
  @apply inline-block min-w-full min-h-full overflow-hidden rounded-lg shadow;
}

.data-table {
  @apply min-w-full leading-normal min-h-full;
}

.table-header {
  @apply px-5 py-3 text-sm font-normal text-center text-gray-800 uppercase bg-white border-b border-gray-200;
}

.action-header {
  min-width: 120px;
}

.table-cell {
  @apply px-5 py-5 text-sm bg-white border-b border-gray-200;
}

.action-cell {
  @apply space-x-2;
}

.loading-row,
.empty-row {
  @apply text-center text-gray-500;
}

.loading-spinner {
  @apply py-8 animate-pulse;
}

.table-row {
  @apply text-center transition-colors cursor-pointer hover:bg-gray-50;
}

.action-button {
  @apply hover:opacity-80 transition-opacity focus:outline-none;
}

.pagination-wrapper {
  @apply mt-0;
}
</style>
