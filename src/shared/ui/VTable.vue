<script setup lang="ts">

type TableProps = {
  title?: string;
  columns: Array<{ label: string; field: string }>;
  data: Array<Record<string, any>>;
  striped?: boolean;
  hoverable?: boolean;
  expandable?: boolean;
  loading?: boolean;
  skeletonRows?: number;
};

const props = withDefaults(defineProps<TableProps>(), {
  loading: false,
  skeletonRows: 10,
});
</script>

<template>
  <div>
    <slot name="toolbar" />

    <h2
        v-if="props.title"
        class="mb-3 fw-semibold"
    >
      {{ props.title }}
    </h2>

    <div class="table-responsive">
      <table
          class="table v-table"
          :class="{
          'table-striped': props.striped,
          'table-hover': props.hoverable
        }"
      >
        <thead class="table-light">
        <tr>
          <th
              v-for="column in props.columns"
              :key="column.field"
          >
            {{ column.label }}
          </th>
          <th class="text-end"></th>
        </tr>
        </thead>

        <tbody v-if="props.loading">
        <tr
            v-for="rowIndex in props.skeletonRows"
            :key="rowIndex"
        >
          <td
              v-for="column in props.columns"
              :key="column.field"
          >
            <div class="placeholder-glow">
              <span class="placeholder col-6"></span>
            </div>
          </td>
          <td class="text-end">
            <div class="placeholder-glow d-flex justify-content-end">
              <span class="placeholder action-skeleton"></span>
            </div>
          </td>
        </tr>
        </tbody>

        <tbody v-else>
        <tr
            v-for="row in props.data"
            :key="row.id"
        >
          <td
              v-for="column in props.columns"
              :key="column.field"
          >
            <span>
                {{ row[column.field] }}
            </span>
          </td>

          <td class="text-end">
            <slot
                name="actions"
                :row="row"
            />
          </td>
        </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<style scoped>
.v-table {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 6px 16px rgba(0,0,0,0.06);
}

.v-table thead th {
  font-weight: 600;
  font-size: 14px;
  padding: 14px 16px;
  border-bottom: 2px solid #f1f3f5;
  background: #f8f9fa;
}

.v-table tbody td {
  padding: 14px 16px;
  vertical-align: middle;
  border-bottom: 1px solid #f1f3f5;
  font-size: 14px;
}

.v-table tbody tr {
  transition: all 0.2s ease;
}

.v-table tbody tr:hover {
  background: #f8fbff;
  transform: scale(1.01);
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}

.v-table tbody tr:last-child td {
  border-bottom: none;
}

.v-table td:last-child {
  width: 120px;
}

.placeholder {
  height: 14px;
  border-radius: 6px;
}

.table-responsive {
  max-height: 70vh;
  overflow-y: auto;
}

.v-table thead th {
  position: sticky;
  top: 0;
  z-index: 2;
}
</style>