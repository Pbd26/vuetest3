<!-- //SFC wrapping a WC// -->
<script setup>
import './wc-compnentes/Mycard.js'

</script>

<!-- Ejemplo simple realizado a nivel de wrapping component, se puede usar el WC directamente en App o en el html, podría customizarse para renderizar generación de tarjetas en función de payloads de APIs, ficheros cargados, formularios rellenados etc... -->
<!-- El SFC podría cumplir la función de encapsular el customizado de un WC componente genérico (card -> menu, lista de datos/funcionalidades, contactos, etc;  tanto en un componente aislado como directamente en App.vue ) -->

<template>

<div class="holder-wrapper">
    <card-holder 
title="Componente importado desde un Web Component"
columns="2"
gap="20px">

<!-- Este uso de cards accede al slot del WC / el cual tiene un fallback case a su vez (un tarjeta tipo placeholder) -->

<!-- Para probar el componente descomentar el siguiente fragmento:  -->


<div class="card">Card 1</div>
<div class="card">Card 2</div>
<div class="card">Card 3</div>
<div class="card">Card 4</div>
<div class="card">Card 5</div>
 
<!-- Si hubiese necesidad de customizar la tarjeta para diferentes usos, se podria establecer una matriz desde el WC js y modificar lo necesario en wrapping componentes de patrones de tarjeta (tarjeta contacto, tarjeta menu, tarjeta ...) -->


</card-holder>
</div>
</template>



<style scoped>

.holder-wrapper{
    margin: 10px;
}

    .card {
      background: #fff;
      border: 1px solid #e2e2e2;
      border-radius: 8px;
      padding: 20px;
      font-size: 14px;
      color: #333;
      font-weight: 700;
      cursor: pointer;
    }
</style>