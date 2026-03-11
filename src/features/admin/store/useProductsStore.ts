import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useProductsStore = defineStore("products", () => {
    const products = ref<any[]>([]);
    const total = ref(0);
    const page = ref(1);
    const limit = 8;
    const searchQuery = ref("");
    const loading = ref(false);

    const totalPages = computed(() => Math.ceil(total.value / limit));

    async function loadProducts() {
        loading.value = true;
        const skip = (page.value - 1) * limit;
        let url = "";

        if (searchQuery.value) {
            url = `https://dummyjson.com/products/search?q=${encodeURIComponent(
                searchQuery.value
            )}&limit=${limit}&skip=${skip}`;
        } else {
            url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
        }

        const res = await fetch(url);
        const json = await res.json();
        products.value = json.products.map((p: any) => ({
            ...p,
            warehouse: p.warehouse || "",
        }));
        total.value = json.total;
        loading.value = false;
    }

    function setPage(p: number) {
        page.value = p;
        loadProducts();
    }

    function prevPage() {
        if (page.value > 1) setPage(page.value - 1);
    }

    function nextPage() {
        if (page.value < totalPages.value) setPage(page.value + 1);
    }

    async function deleteProduct(id: number) {
        products.value = products.value.filter((p) => p.id !== id);
        total.value--;

        if (products.value.length < limit) {
            const skip = page.value * limit - products.value.length;
            if (skip < total.value) {
                const res = await fetch(
                    `https://dummyjson.com/products?limit=${limit - products.value.length}&skip=${skip}`
                );
                const json = await res.json();
                products.value = [...products.value, ...json.products];
            }
        }
    }

    function editProduct(id: number, data: Partial<any>) {
        const index = products.value.findIndex((p) => p.id === id);
        if (index !== -1) {
            products.value[index] = { ...products.value[index], ...data };
        }
    }

    return {
        products,
        total,
        page,
        limit,
        searchQuery,
        loading,
        totalPages,
        loadProducts,
        setPage,
        prevPage,
        nextPage,
        deleteProduct,
        editProduct,
    };
});