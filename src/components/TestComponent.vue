<!-- Test Component (reactive fine grained rendering, casting attributes, $attrs, ) -->
<!-- /* EXCEL 4, 10, 17 */ -->
<script setup>
import { ref } from 'vue'   // 4.to initialize reactive data
import {reactive} from 'vue' // 4. to initialize reactive data (objects)
import {useStore} from 'vuex'

//Relativo a reactividad declarativa
const count = ref(0)
const reactiveObj = reactive({ count: 0 }) // 4. reactive object

//Relativo al Store
const store = useStore()

//Puede tomar un segundo argumento (payload)
function addToEstado(){
  store.dispatch('incrementEstado')
}

function substractToEstado(){
  store.dispatch('decreasementEstado')
}
//para acceder a getters desde el script
//const estadosTimesthree = computed(()=> store.getters.totalItems)

</script>

<template>
<!-- Este fragmento trata de reactividad  declarativa -->
<div class="main-wrapper">
  <h3>Test Component ref / reactive </h3>
  <div>{{ count }}</div>
  <div>{{ reactiveObj.count }}</div>
 
  <div class="wrapper">
    <button @click="count++">Increment ref</button>
    <button @click="reactiveObj.count++">Increment reactive</button>
  </div>

  <!-- Manejo de datos via store -->
  <div>

    <p>{{ store.state.nombre }}</p>
    <p>
        Store data:  ** {{store.state.estado }} **
    </p>
    <p>
      Stored data + 3:  ** {{store.getters.incrementPlustThree }} **
    </p>
        <p>
      Stored data - 3:  ** {{store.getters.decreasementMinusThree}} **
    </p>
    <button @click="addToEstado"> Plus + 1</button> 
    <button @click="substractToEstado"> Minus - 1</button> 
  </div>

</div>

</template>

<style scoped>
.wrapper {
  display: flex;
  justify-content: center;
  gap: 10px;
  padding: 10px;
}

.main-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  border: 1px solid #ccc;
}
</style>