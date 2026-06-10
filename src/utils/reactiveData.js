/* EXCEL 5 */
/* datos reactivos para compartir entre componnentes */

import {ref, reactive} from 'vue'

export const sharedData = ref('this is valor inicial')
export const sharedReactiveObject = reactive({
    name: 'Objeto Reactivo',
    amount: 1,
    items: ['item1', 'item2', 'item3']
})