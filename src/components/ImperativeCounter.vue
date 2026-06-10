<!-- <script setup>
import { onMounted, onUnmounted } from 'vue'

let cuenta = 0
let observers = []

function subscribe(fn) {
  observers.push(fn)
}

function notify() {
  observers.forEach(fn => fn(cuenta))
}

function updateDOM() {
  const el = document.getElementById('valor-reactivo-imperativo')
  if (el) el.innerText = cuenta
}

onMounted(() => {
  subscribe(updateDOM)
  notify()
})

onUnmounted(() => {
  observers = []
})

function increaseManual() {
  cuenta++
  notify()
}

function decreaseManual() {
  cuenta--
  notify()
}
</script> -->

<script>
export default {
    //valores a manipular
  data() {
    return {
        cuenta: 0,
        observers: [],
    }
  },
  //suscribe to DOM, set initial value on screen
  mounted() {
    this.subscribe(this.updateDOM)
    this.notify()
   
  },

  //When the component is removed from the DOM, it clears all subscribers 
  unmounted() {
    this.observers = []
    
  },

  methods: {
    // suscribe all functions that are passed (updateDom, updateChart, etc...)
    subscribe(fn) {
      this.observers.push(fn)
    },

    //pasa this.cuenta como argumento en cada función del array
    notify() {
      this.observers.forEach(fn => fn(this.cuenta))
       console.log(this.observers)
    },

    //actualizar el documento; OBSERVER
    updateDOM() {
      const el = document.getElementById('valor-reactivo-imperativo')
      if (el) el.innerText = this.cuenta
    },

    //metodos para incrementar y reducir la cantidad
    increaseManual() {
      this.cuenta++
      this.notify()
    },

    decreaseManual() {
      this.cuenta--
      this.notify()
    }
  }
}

//Se apriebta el botón (cambia la cuenta a, notify() proporcional la nueva cuenta a los observers acumlados en suscribe(); se activa updateDOM() y actualiza el contenido del span, el span muestra el valor nuevo)
</script>


<template>
  <div>
    <p>Valor reactivo no declarativo: <span id="valor-reactivo-imperativo"></span></p>
    <button @click="increaseManual">Plus</button>
    <button @click="decreaseManual">Minus</button>
  </div>
</template>