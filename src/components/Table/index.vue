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
              :style="{ width: column.width }"
            >
              {{ column.title }}
            </th>
            <th v-if="hasActions" class="table-header action-header" />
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
              >
                <slot
                  :name="`cell-${column.field}`"
                  :value="row[column.field]"
                  :row="row"
                >
                  {{ row[column.field] }}
                </slot>
              </td>
              <td v-if="hasActions" class="table-cell action-cell">
                <button
                  v-for="action in actions"
                  :key="action.label"
                  type="button"
                  class="action-button"
                  @click.stop="action.onClick(row, $event)"
                >
                  {{ action.label }}
                </button>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
    <div v-if="showPagination" class="pagination-wrapper">
      <slot name="pagination">
        <Pagination :total="totalItems" @page-change="handlePageChange" />
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, defineProps, defineEmits, onMounted } from 'vue';
import Pagination from './components/pagination.vue';

interface BasicColumn {
  title: string;
  field: string;
  width?: string;
  sortable?: boolean;
}

interface TableAction {
  label: string;
  onClick: (row: any, event: MouseEvent) => void;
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
      value.every(col => 'title' in col && 'field' in col)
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
    default: 'No data available',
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

const emit = defineEmits(['row-click', 'page-change']);

const hasActions = computed(() => props.actions.length > 0);

const handleRowClick = (row: any) => {
  emit('row-click', row);
};

const handlePageChange = (page: number) => {
  emit('page-change', page);
};

</script>

<style scoped>
.table-container {
  @apply px-4 py-4 -mx-4 overflow-x-auto sm:-mx-8 sm:px-8;

}


.table-wrapper {
  @apply inline-block min-w-full min-h-full overflow-hidden rounded-lg shadow;
}

.data-table {
  @apply min-w-full leading-normal min-h-full;
}

.table-header {
  @apply px-5 py-3 text-sm font-normal text-left text-gray-800 uppercase bg-white border-b border-gray-200;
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
  @apply transition-colors cursor-pointer hover:bg-gray-50;
}

.action-button {
  @apply text-indigo-600 hover:text-indigo-900 focus:outline-none;
}

.pagination-wrapper {
  @apply mt-4;
}
</style>
