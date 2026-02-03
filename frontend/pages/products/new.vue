<template>
  <div class="container">
    <NuxtLink to="/" class="back-link">← Volver a la lista</NuxtLink>

    <div class="card">
      <h2>Nuevo Producto</h2>
      
      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label for="nombre">Nombre *</label>
          <input
            id="nombre"
            v-model="formData.nombre"
            type="text"
            required
            placeholder="Ingresa el nombre del producto"
          />
        </div>

        <div class="form-group">
          <label for="descripcion">Descripción *</label>
          <textarea
            id="descripcion"
            v-model="formData.descripcion"
            required
            placeholder="Describe el producto"
          ></textarea>
        </div>

        <div class="form-group">
          <label for="precio">Precio *</label>
          <input
            id="precio"
            v-model.number="formData.precio"
            type="number"
            step="0.01"
            min="0"
            required
            placeholder="0.00"
          />
        </div>

        <div class="form-group">
          <label for="stock">Stock *</label>
          <input
            id="stock"
            v-model.number="formData.stock"
            type="number"
            min="0"
            required
            placeholder="0"
          />
        </div>

        <div class="form-group">
          <label for="imagen">URL de Imagen</label>
          <input
            id="imagen"
            v-model="formData.imagen"
            type="url"
            placeholder="https://ejemplo.com/imagen.jpg"
          />
        </div>

        <div v-if="error" class="error">
          {{ error }}
        </div>

        <div class="form-actions">
          <NuxtLink to="/" class="btn btn-secondary">
            Cancelar
          </NuxtLink>
          <button type="submit" class="btn btn-primary" :disabled="loading">
            {{ loading ? 'Guardando...' : 'Guardar Producto' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig();
const apiBase = process.server ? (config as any).apiBase : config.public.apiBase;
const router = useRouter();

const formData = ref({
  nombre: '',
  descripcion: '',
  precio: 0,
  stock: 0,
  imagen: '',
});

const loading = ref(false);
const error = ref('');

const handleSubmit = async () => {
  loading.value = true;
  error.value = '';

  try {
    await $fetch(`${apiBase}/products`, {
      method: 'POST',
      body: formData.value,
    });

    router.push('/');
  } catch (err: any) {
    error.value = err.data?.message || 'Error al crear el producto';
    console.error(err);
  } finally {
    loading.value = false;
  }
};
</script>
