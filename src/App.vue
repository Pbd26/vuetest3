<script setup>
import TestComponent from './components/TestComponent.vue'
import {withStyles} from './utils/withStyles' // 3. HOC style add
import {sharedData} from './utils/reactiveData.js' // 4. reactive data shared across components
import {sharedReactiveObject} from './utils/reactiveData.js' // 4. reactive data shared across components (objects)
import MyCardHolder from './components/MyCardHolder.vue'
import PropTest from './components/PropTest.vue'
import AsyncElement from './components/AsyncElement.vue'
import VariableComponent from './components/VariableComponent.vue'
import AsyncComponent from './components/AsyncComponent.vue'
import ImperativeCounter from './components/ImperativeCounter.vue'


/* Se inyecta estilo via HOC (podría ser cualquier funcionalidad (auth, loading states, error manage, etc... )) */
const StyledComponent = withStyles(TestComponent, {
  border: '2px solid #ddd',
  padding: '40px',
  borderRadius: '5px',  
  color: '#fff',
  letterSpacing: '3px',
  backgroundColor: 'blue',
  margin: '10px'
})


</script>

<!-- Create Optional API version -->

<template>
<div>
  <!-- Este componente trata de reactividad no declarativa -->
  <ImperativeCounter/>
  <!-- Este componente trata de reactividad declarativa -->
  <TestComponent />
  <!-- Este componente trata uso de  HOC -->
  <StyledComponent />

  <!-- Shared Reactive Data -->
  <div>
    <p>Shared Reactive Data: {{ sharedData }}</p>
    <p>This is {{ sharedReactiveObject.name }} which has {{ sharedReactiveObject.amount }} items, an array : {{ sharedReactiveObject.items}}</p>
  </div>
<!-- WC wrapped in SFC -->
  <MyCardHolder />

  <!-- Tests de props y inyección de html -->
   <!-- Si se descomenta el componente con el atributo requerido, el warning desparece -->
   <PropTest  requerido="instancia para descomentar y ver warning" title="ola"/>
  <!--  <PropTest  /> -->
  <PropTest requerido="instancia con slot rellenado"  style="color: yellow; background-color: red; font-size: 50px; letter-spacing: 20px;">
    <p>Texto dentro de slot</p>
    <p>Texto dentro de slot</p>
    <p>Texto dentro de slot</p>
    <p>Texto dentro de slot</p>
    <p>Texto dentro de slot</p>
  </PropTest>
  
  <PropTest  requerido="instancia Componente A customizado" style="background-color: green; font-size: 2rem;"/>

  <AsyncElement />

  <VariableComponent/>

  <AsyncComponent/>

</div>
</template>
