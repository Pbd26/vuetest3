# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).


# Test Vue 3:

## ELEMENTOS Y FUNCIONALIDADE OBSERVADAS:

1. FUNCIONALIDADES FRAMEWORKS: (VUE3)
2. Store Nativo (store.js / TestComponent.vue)
3. HOC (withStyle.js / App.vue)
4. Reactividad No Declarativa (ImperativeCounter.vue)
5. Reactividad externa (reactiveData.js / App.vue)
6. Soporte WC Nativo  (wc-components/MyCard.js / MyCardHolder.vue / App.vue)
7. Soporte acceso a slots como WC (MyCard.js / MyCardHolder.vue)
8. Soporte para slot default con contenido previo (MyCard.js)
9. Variables Computadas Asincronas (AsyncElement.vue)
10. Insertar html desde un string  (PropTest.vue)
11. Tags dinámicos (variable-component-selection (ComponentA,B,C.vue) / VariableComponent.vue )
12. Asignar propiedades no definidas previamente (PropTest.vue / ComponentA.vue)
13. Cast de atributos (PropTest.vue)
14. Definir atributos como requeridos (Proptest.vue)  
15. Componentes Extensibles ** (Observaciones 3 - 3.1, 3.2, 3.3)
16. Reactividad con promesas (AsyncComponent.vue)
17. Rendereo Parcial (TestComponent.vue)

## Observaciones:

1. Los scripts de los componentes fueron deliberadamente utilizados aleatoriamente <script setup></script> y <script><script/>, para probar limites y acostumbrarse a ambas formas de desplegar y conectar datos.  

2. Las plantillas y ejemplos de CSS utilizados no están pensandos bajo ninguna circusntancia apelando a cualquier estética o lógica de diseño. Tampoco hay diseño responsivo, mobile first ni similar. Las elecciones de CSS existen simplmente para desplegar elementos y visualizar de la forma más rudimentaria y simple, para apoyar el aprendizaje de otras funcionalidades.

3. Los items del punto 15 se aplican de manera global en diversos componentes, apelando a prinpcios de diseño, entendiendo estrcutura y funcionalidad del componente como una zona delimiatada para "accesorios y funcionalidades" ilimitadas, para ejemplificar:
    
    
    Punto 15 Componentes extensibless:

    3.1 <slot> y <template> ~ (scoped slots) como elementos extensibles (para dsiponer elementos html o subgrupos de estos)  

    3.2 Via v-bind=$attrs se pueden extender los atributos de un componente (originalmente por herencia) via transbordo (fallthrough) hacia nodos internos, yendo así más allá de props y configuraciones fijas.

    3.3 En relación a funcionalidades, ya sea envolviendo o anidando componentes para añadirlas (HOC) o bien inyectando lógica (composables), se puede extender el rango dinámico de un componente, para añadir capacidades transversales como autenticación, gestión de estilos, estados de carga (loading) o manejo de errores entre otras.


4. Por ser un ejercicio, tampoco hay una organización de vistas o archivado de componente más allá de algo meramente práctico (más no por ello estandar, ni correcto)

5. 