<!-- Variables computadas asincronas -->
 <!-- /* EXCEL 9, 16 */ -->


 <script setup>
import {computed, ref} from 'vue'
import {computedAsync} from '@vueuse/core'


/* 
Tipo de indicadores:

[uf, ivp, dolar, dolar_intercambio, euro, ipc, utm, imacec, tpm, libra_cobre, tasa_desempleo, bitcoin] */

const tipo_indicador = 'euro';
const urlTest = `https://mindicador.cl/api/${tipo_indicador}`;

//variable computada ascincrona declarada, con fallback null
const dataIndicador = computedAsync(async () => {
  const indicador =  await fetch(urlTest);
  const data = await indicador.json();
  return data;
},null);

// variables computadas, si existe un valor proveniente del fetch, procesa una vez y almacenan para proveer.

const cantidadOficial = computed(()=>{
  if (!dataIndicador.value) return 0;
  return `${dataIndicador.value.serie[0].valor} $`;
})

const cantidadOficialPorDos = computed(() => {
  if (!dataIndicador.value) return 0;
  return dataIndicador.value.serie[0].valor * 2;
});


</script>

<template>
<div class="holder-wrapper">
    <div class="card">
    <h3>Código Divisa: {{ dataIndicador?.codigo }}</h3>
    <h4>Nombre: {{ dataIndicador?.nombre }}</h4>
    <h3>Valor original: {{ cantidadOficial }}</h3>
    <h3>Valor por 2: {{ cantidadOficialPorDos }}</h3>
</div>
<a href="https://mindicador.cl" target="_blank">API Banco Central (Documentación)</a>
</div>
</template>


<style scoped>

.holder-wrapper{
    margin: 20px;
}

    .card {
      background: #333;
      color: #fff;
      border: 1px solid #e2e2e2;
      border-radius: 8px;
      padding: 20px;
      font-size: 1rem;
      font-weight: 700;
      cursor: pointer;
      margin: 10px 0;
    }
</style>