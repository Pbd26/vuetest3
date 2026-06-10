<!-- Variable Component  <component :is="currentComponent" />-->

<!-- Importing x components from components/variable-components-selection  -->
 <!-- /* EXCEL 11 */ -->

<script>

import ComponentA from './variable-component-selection/ComponentA.vue';
import ComponentB from './variable-component-selection/ComponentB.vue';
import ComponentC from './variable-component-selection/ComponentC.vue';

export default{
 components: {
ComponentA, ComponentB, ComponentC
 },
     data(){
        return {comp: 'ComponentA'}
    }
}

</script>

<template>
    <component :is="comp" />
    <button @click="comp='ComponentA'">A</button>
    <button @click="comp='ComponentB'">B</button>
    <button @click="comp='ComponentC'">C</button>
</template>