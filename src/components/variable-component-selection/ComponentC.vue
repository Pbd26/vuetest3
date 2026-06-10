<script>

export default{
    data(){
   return{
     name: 'Instancia de componente C',
     description: 'más texto para confirmar componente'
}
   }
}
</script>

<template>
    <div>
        <h2>{{ name }}</h2>
        <p>
            {{ description }}
        </p>
    </div>
</template>