# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).


# Test Vue 3:

## ELEMENTOS Y FUNCIONALIDADE OBSERVADAS:

1. FUNCIONALIDADES FRAMEWORKS: (VUE3)
2. Store Nativo
3. HOC
4. Reactividad No Declarativa 
5. Reactividad externa 
6. Soporte WC Nativo  
7. Soporte acceso a slots como WC
8. Soporte para slot default con contenido previo
9. Variables Computadas Asincronas 
10. Insertar html desde un string  
11. Tags dinámicos 
12. Asignar propiedades no definidas previamente
13. Cast de atributos
14. Definir atributos como requeridos  
15. Componentes Extensibles **
16. Reactividad con promesas
17. Rendereo Parcial 

## Observaciones:

1. Los scripts de los componentes fueron deliberadamente utilizados aleatoriamente <script setup></script> y <script><script/>, para probar limites y acostumbrarse a ambas formas de desplegar y conectar datos.  

2. Las plantillas y ejemplos de CSS utilizados no están pensandos bajo ninguna circusntancia apelando a cualquier estética o lógica de diseño. Existen simplmente para desplegar elementos y visualizar de la forma más rudimentaria y simple, para apoyar el aprendizaje de otras funcionalidades.

3. Los items 15 y 17, se aplican de manera global en diversos componentes, apelando a prinpcios de diseño, entendiendo estrcutura y funcionalidad del componente como una zona delimiatada para "accesorios y funcionalidades" ilimitadas, para ejemplificar:
    
    
    Punto 15 Componentes extensibless:

    3.1 <slot> y <template> ~ (scoped slots) como elementos extensibles (para dsiponer elementos html o subgrupos de estos)  

    3.2 Via v-bind=$attrs se pueden extender los atributos de un componente (originalmente por herencia) via transbordo (fallthrough) hacia nodos internos, yendo así más allá de props y configuraciones fijas.

    3.3 En relación a funcionalidades, ya sea envolviendo o anidando componentes (HOC) o inyectando lógica (composables), se puede extender el rango dinámico de una función, para crear autenticación, añadir estilos, gestionar carga (loading), errores y otras funcionalidades deseadas.

    Punto 17 Renderizado Parcial:

    por medio de signals (ref() para tipos primitivos y reactive() para complejos) se puede implementar un diseño sustentando en fine-grain-rendering. De forma tal que el renderizado queda sujeto a la tracabilidad y enrutado de las dependecias de estos estados de manera subterraena (proxy wiring) en la aplicación
