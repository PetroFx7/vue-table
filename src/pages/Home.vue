<script setup lang="ts">
import VButton from "@/shared/ui/VButton.vue";
</script>

<template>
  <div class="home">
    <div class="home__hero">
      <h1 class="home__title">
        Product Management System
      </h1>

      <p class="home__subtitle">
        Manage products, warehouses and statistics in one convenient dashboard.
      </p>

      <div class="home__actions">
        <VButton
            text="Go to Products"
            variant="primary"
            to="/admin"
        />
      </div>
    </div>

    <div class="home__features">
      <div class="feature">
        <div class="feature__icon">📦</div>
        <h3>Products</h3>
        <p>Manage product catalog, prices and stock.</p>
      </div>

      <div class="feature">
        <div class="feature__icon">🏬</div>
        <h3>Warehouses</h3>
        <p>Create and assign warehouses to products.</p>
      </div>

      <div class="feature">
        <div class="feature__icon">📊</div>
        <h3>Analytics</h3>
        <p>View statistics and totals for your products.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home {
  min-height: calc(100vh - 80px);
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  gap: 60px;
}


.home__hero {
  text-align: center;
  max-width: 700px;
  margin: 0 auto;
}

.home__title {
  font-size: 42px;
  font-weight: 700;
  margin-bottom: 16px;
}

.home__subtitle {
  font-size: 18px;
  color: #666;
  margin-bottom: 28px;
}

.home__actions {
  display: flex;
  justify-content: center;
  gap: 16px;
}

.home__features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 24px;
  max-width: 1000px;
  margin: 0 auto;
}

.feature {
  background: white;
  border-radius: 12px;
  padding: 24px;
  text-align: center;
  box-shadow: 0 6px 18px rgba(0,0,0,0.08);
  transition: transform .2s ease, box-shadow .2s ease;
}

.feature:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 24px rgba(0,0,0,0.12);
}

.feature__icon {
  font-size: 32px;
  margin-bottom: 12px;
}
</style>