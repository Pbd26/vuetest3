<script>
import {h, defineAsyncComponent } from 'vue'

export default {
  
  components: {
        AsyncElement: defineAsyncComponent({
        // loader: () => import('./components/AsyncElement.vue'),
     
        loader: () => {
        return new Promise((resolve) => {
            setTimeout(() => {
            resolve(import('./AsyncElement.vue'))
            }, 4000) 
        })
        
        //setTimeOut para simular una demora en el fetch que gatille el error.
        //Como demora más de 3 segundos, aparecen errores en la consola avisando del problema.
        //Si el tiempo se baja a 2000 los warns/errrores dejan de aparecer. 

},
      


     // Podría importar componentes y/o animaciones para manejar la carga y error, pero quise hacer algo más rápido.
      loadingComponent: {
        render() {
          return h('div', { class: 'spinner-text', style:{padding: '20px', fontSize: '30px', backgroundColor: '#ddd', color: '#333', margin:'10px', borderRadius: '5px'} },  'Cargando datos...')
        }
      },
      delay: 200,

      errorComponent: {
        render() {
          return h('p', { style: 'color: red; padding: 20px; background-color: #ddd; margin: 10px; font-size: 20px; border-radius: 5px' }, 'Error al cargar el fragmento.')
        }
      },
      timeout: 3000
    })
  }
}
</script>

<template>
  <div>
    <h2>Options API Layout  ~ < Suspense > using defineAsyncComponents </h2>
    
    <!-- Reusando un component que hace funciona de manera asíncrona-->
    <AsyncElement />
  </div>
</template>
