<script setup lang="ts">
import { onMounted, ref, computed } from "vue";
import { useProductsStore } from "@/features/admin/store/useProductsStore.ts";
import VTable from "@/shared/ui/VTable.vue";
import VButton from "@/shared/ui/VButton.vue";
import VInput from "@/shared/ui/VInput.vue";
import VActionMenu from "@/shared/ui/VActionMenu.vue";
import VModal from "@/shared/ui/VModal.vue";
import {toast} from "vue-sonner";

const pageCount = computed(() => productsStore.products.length);
const totalCount = computed(() => productsStore.total);
const pageTotalPrice = computed(() =>
    productsStore.products.reduce((sum, p) => sum + Number(p.price || 0), 0)
);

const productsStore = useProductsStore();
const selectedProduct = ref<any | null>(null);
const warehouseName = ref("");

const editForm = ref({
  title: "",
  category: "",
  price: "",
  warehouse: "",
});

const createForm = ref({
  title: "",
  category: "",
  price: "",
  warehouse: "",
});

const columns = [
  { label: "Title", field: "title" },
  { label: "Category", field: "category" },
  { label: "Price", field: "price" },
  { label: "Stock", field: "stock" },
  { label: "Rating", field: "rating" },
  { label: "Warehouse", field: "warehouse" },

];

const showDeleteModal = ref(false);
const showEditModal = ref(false);
const showWarehouseModal = ref(false);
const showCreateModal = ref(false);


function onSearch() {
  productsStore.setPage(1);
}

function handleAction(action: string, row: any) {
  if (action === "delete") {
    selectedProduct.value = row.id;
    showDeleteModal.value = true;
  }
  if (action === "edit") {
    selectedProduct.value = row;
    editForm.value = {
      title: row.title,
      category: row.category,
      price: row.price,
      warehouse: row.warehouse,
    };
    showEditModal.value = true;
  }
}

function handleDelete() {
  if (selectedProduct.value) {
    productsStore.deleteProduct(selectedProduct.value);
    showDeleteModal.value = false;
    toast.success("Product deleted!");
  }
}

function handleSave() {
  if (selectedProduct.value) {
    productsStore.editProduct(selectedProduct.value.id, { ...editForm.value });
    showEditModal.value = false;
    selectedProduct.value = null;
    toast.success("Product updated!");
  }
}

function handleWarehouseCreate() {
  if (!warehouseName.value) return;

  if (selectedProduct.value) {
    editForm.value.warehouse = warehouseName.value;
    toast.success(`Warehouse "${warehouseName.value}" created!`);
  }

  warehouseName.value = "";
  showWarehouseModal.value = false;
}

function handleCreate() {
  const newId = Math.max(...productsStore.products.map(p => p.id)) + 1;
  productsStore.products.push({
    id: newId,
    ...createForm.value,
    stock: 0,
    rating: 0,
  });
  productsStore.total++;
  toast.success("Product created!");
  showCreateModal.value = false;
  createForm.value = { title: "", category: "", price: "", warehouse: "" };
}

onMounted(() => {
  productsStore.loadProducts();
});
</script>

<template>
  <div class="container mt-4">
    <VTable
        title="Products"
        :columns="columns"
        :data="productsStore.products"
        :loading="productsStore.loading"
        striped
        hoverable
    >
      <template #toolbar>
        <div class="d-flex align-items-baseline gap-2">
          <VInput
              v-model="productsStore.searchQuery"
              placeholder="Search products..."
              variant="search"
              @keyup.enter="onSearch"
          />
          <VButton text="Search" variant="primary" @click="onSearch" />
        </div>
      </template>

      <template #actions="{ row }">
        <VActionMenu
            :actions="[
            { label: 'Edit', value: 'edit' },
            { label: 'Delete', value: 'delete', danger: true }
          ]"
            @select="(action) => handleAction(action, row)"
        />
      </template>
    </VTable>
    <div class="d-flex justify-content-between align-items-center mb-2">
      <VButton text="Create Product" variant="primary" @click="showCreateModal = true" />
      <div>
        <strong>Page items:</strong> {{ pageCount }} |
        <strong>Total items:</strong> {{ totalCount }} |
        <strong>Page total price:</strong> ${{ pageTotalPrice.toFixed(2) }}
      </div>
    </div>
    <VModal
        v-model:show="showDeleteModal"
        title="Delete product"
    >
      <template #default>
        <h2>
          Are you sure you want to delete this product?
        </h2>
      </template>
      <template #footer>
        <VButton
            variant="outline"
            text="Cancel"
            @click="showDeleteModal = false"
        />
        <VButton
            variant="danger"
            text="Delete"
            @click="handleDelete"
        />
      </template>
    </VModal>
    <VModal
        v-model:show="showEditModal"
        title="Edit Product"
    >
      <template #default>
        <div class="d-flex flex-column gap-2">
          <VInput v-model="editForm.title" label="Title" />
          <VInput v-model="editForm.category" label="Category" />
          <VInput v-model="editForm.price" label="Price" type="number" />
        </div>
        <div class="d-flex gap-2 align-items-center">
          <VInput label="Warehouse" v-model="editForm.warehouse" readonly />
          <VButton
              size="sm"
              text="Create Warehouse"
              @click="showWarehouseModal = true"
              class="mt-3"
          />
        </div>
      </template>

      <template #footer>
        <VButton
            variant="outline"
            text="Cancel"
            @click="showEditModal = false"
        />
        <VButton
            variant="primary"
            text="Save"
            @click="handleSave"
        />
      </template>
    </VModal>
    <VModal
        v-model:show="showWarehouseModal"
        title="Create Warehouse"
    >
      <template #default>
        <VInput
            v-model="warehouseName"
            label="Warehouse Name"
            placeholder="Enter warehouse name"
        />
      </template>

      <template #footer>
        <VButton
            variant="outline"
            text="Cancel"
            @click="showWarehouseModal = false"
        />
        <VButton
            variant="primary"
            text="Save"
            @click="handleWarehouseCreate"
        />
      </template>
    </VModal>
    <VModal
        v-model:show="showCreateModal"
        title="Create Product"
    >
      <template #default>
        <div class="d-flex flex-column gap-2">
          <VInput v-model="createForm.title" label="Title" />
          <VInput v-model="createForm.category" label="Category" />
          <VInput v-model="createForm.price" label="Price" type="number" />
          <VInput v-model="createForm.warehouse" label="Warehouse" />
        </div>
      </template>

      <template #footer>
        <VButton variant="outline" text="Cancel" @click="showCreateModal = false" />
        <VButton variant="primary" text="Save" @click="handleCreate" />
      </template>
    </VModal>

    <div class="table-pagination mt-3">
      <VButton text="Prev" size="sm" variant="ghost" :disabled="productsStore.page === 1" @click="productsStore.prevPage"/>
      <VButton
          v-for="p in productsStore.totalPages"
          :key="p"
          :text="String(p)"
          size="sm"
          :variant="p === productsStore.page ? 'primary' : 'ghost'"
          @click="productsStore.setPage(p)"
      />
      <VButton text="Next" size="sm" variant="ghost" :disabled="productsStore.page === productsStore.totalPages" @click="productsStore.nextPage"/>
    </div>
  </div>
</template>

<style scoped>
.table-pagination {
  margin-top: 16px;
  display: flex;
  gap: 6px;
  justify-content: center;
  flex-wrap: wrap;
}
</style>