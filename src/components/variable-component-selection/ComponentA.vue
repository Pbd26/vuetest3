<!-- Patrón de componente variable -->

<script>

export default{
    data(){
   return{
     name: 'Instancia de componente A'
}
   }
}
</script>

<template>

    <div v-bind="$attrs">
        <h2>{{ name }}</h2>
    </div>


    <!-- More than 1 fragment -->
    <!--   
    <div v-bind="$attrs">
        <h2>{{ name }}</h2>
    </div>

    <div>
        <h2>Other root</h2>
    </div> 
    -->
</template>

<style scoped>
/* Passing attributes presents within the componente to te h2 via inherit */
h2 {
    font-size: inherit;
    color: inherit;
    letter-spacing: inherit;
}
</style>