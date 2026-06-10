/* import {h, defineComponent} from 'vue'

export function withStyles(WrappedComponent, styles) {
    return defineComponent({
        name: `WithStyles(${WrappedComponent.name ?? 'Component'})`,

        render(){
            const merged = {
                ...this.$attrs,
                styles: [styles, this.$attrs.styles, this.$slots]
            }
            return h(WrappedComponent, merged)
        }
    })  
}
 */
// utils/withStyles.js
import { h, defineComponent } from 'vue'

export function withStyles(WrappedComponent, styles = {}) {
  return defineComponent({
    render() {
      return h(WrappedComponent, { ...this.$attrs, style: styles }, this.$slots)
    }
  })
}