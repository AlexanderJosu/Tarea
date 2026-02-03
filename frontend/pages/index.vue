<template>
  <div>
    <div class="header">
      <h1>🛍️ Gestión de Productos</h1>
      <p>Sistema de administración con Vue SSR + NestJS</p>
    </div>

    <div class="container">
      <div class="card">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
          <h2>Lista de Productos</h2>
          <NuxtLink to="/products/new" class="btn btn-primary">
            ➕ Nuevo Producto
          </NuxtLink>
        </div>

        <div v-if="pending" class="loading">
          Cargando productos...
        </div>

        <div v-else-if="error" class="error">
          Error al cargar productos: {{ error.message }}
        </div>

        <div v-else-if="products && products.length === 0" class="empty-state">
          <h2>No hay productos</h2>
          <p>Comienza agregando tu primer producto</p>
        </div>

        <div v-else class="products-grid">
          <div v-for="product in products" :key="product.id" class="product-card">
            <img 
              :src="product.imagen || 'https://via.placeholder.com/300x200?text=Sin+Imagen'" 
              :alt="product.nombre"
              class="product-image"
            />
            <div class="product-content">
              <h3 class="product-title">{{ product.nombre }}</h3>
              <p class="product-description">{{ product.descripcion }}</p>
              <p class="product-price">${{ product.precio }}</p>
              <p class="product-stock">Stock: {{ product.stock }} unidades</p>
              <div class="product-actions">
                <NuxtLink :to="`/products/${product.id}`" class="btn btn-secondary">
                  Ver Detalles
                </NuxtLink>
                <button @click="deleteProduct(product.id)" class="btn btn-danger">
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig();
const apiBase = process.server ? (config as any).apiBase : config.public.apiBase;

// Obtener productos con SSR
const { data: products, pending, error, refresh } = await useFetch(`${apiBase}/products`);

// Función para eliminar producto
const deleteProduct = async (id: number) => {
  if (!confirm('¿Estás seguro de que deseas eliminar este producto?')) {
    return;
  }

  try {
    await $fetch(`${apiBase}/products/${id}`, {
      method: 'DELETE',
    });
    refresh(); // Recargar la lista
  } catch (err) {
    alert('Error al eliminar el producto');
    console.error(err);
  }
};
</script>
