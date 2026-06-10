/* Storing random values to test within the app */
/* EXCEL 2 */

import { createApp } from "vue";
import { createStore } from "vuex";

export default createStore({
  state() {
    return {
      estado: 20,
      nombre: 'mario'
    };
  },
//deben ser síncronos
  mutations: {
    incrementEstado(state) {
      state.estado++;
    },
    decreasementEstado(state) {
      state.estado--;
    },
  },
  //puede tomar estado y otros getters como argumentos,
  //se pueden hacer calculos o procesar estados a nivel store (totales, subototales, otros calculos o procesamientos)
  //(state,getters)
  getters: {
    incrementPlustThree(state) {
      return state.estado + 3;
    },
    decreasementMinusThree(state) {
      return state.estado - 3;
    },
  },
  //Para poder ejecutar código asíncrono mantener 
  //tambien soporta (payload)
  actions: {
    incrementEstado(context) {
      context.commit("incrementEstado");
    },
    decreasementEstado(context) {
      context.commit("incrementEstado");
    },
  },
});
