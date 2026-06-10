<!-- Attributes cast, required, props inherit ($attrs) -->
<!-- /* EXCEL 12, 13, 14, 17 */ -->  

<script>
import ComponentA from './variable-component-selection/ComponentA.vue';

export default{
inheritAttrs: false,

    data(){
        return{
            stringHTML : 'texto para probar inyección de html'
        }
    },
    props:{
        //Si este atributo no se declara en el componente, se recibe un warning
        requerido: {
            type: String,
            required: true,
        },
        //Attribute casting to set a fallback value
         title: {type: String, required: false, default: 'Fallback Title'}
    },
    components:{
        ComponentA
    }
}
</script>

<template>
    <div class="holder-wrapper">

        <div class="card">{{ title }}</div>
        <div class="card" v-html="stringHTML">

        </div >
        <div class="card">{{ requerido || 'attrReq vacío' }}</div >
    
        <ComponentA v-bind="$attrs"/>    

        <!-- Probando Slots directamente en un componente de vue-->
        <slot ></slot>
    </div>


   
</template>


<style scoped>

.holder-wrapper{
    margin: 10px;
    padding: 3px;
    border: 1px solid #c3c3c3;
    border-radius: 5px;
}

.card {
background-color: #3d3d3d;
border: 1px solid #e2e2e2;
border-radius: 8px;
padding: 20px;
font-weight: 700;
cursor: pointer;
margin: 10px 0;
}


</style>