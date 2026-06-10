/* Uso y registro de componente nativo */
/* EXCEL 6 */

// se declara el componente nativo (web component)
class CardHolder extends HTMLElement {
    // se definen los atributos que el componente va a observar para re-renderizarse
  static get observedAttributes() {
    return ['title', 'columns', 'gap']
  }

  // se crea el shadow DOM para encapsular estilos y estructura
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
  }

  // se renderiza el componente cada vez que se conecta al DOM o cuando alguno de los atributos observados cambia
  connectedCallback() { this.render() }
  attributeChangedCallback() { this.render() }

  //renderizado
  render() {
    // se obtienen los atributos y se crean valores de fallback en caso de que no estén presentes
    const title   = this.getAttribute('title')   ?? ''
    const columns = this.getAttribute('columns') ?? '3'
    const gap     = this.getAttribute('gap')     ?? '16px'

    // se crea el template del componente, incluyendo estilos y estructura, y se inserta en el shadow DOM
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        .grid {
          display: grid;
          grid-template-columns: repeat(${columns}, minmax(0, 1fr));
          gap: ${gap};
        }
        .fallback {
      color: #999;
      font-size: 14px;
      padding: 20px;
      border: 1px solid #ccc;
      border-radius: 6px;
      text-align: center;
      grid-column: 1 / -1;
      justify-self: center;
    }

      </style>
      ${title ? `<h2>${title}</h2>` : ''}
      <div class="grid">
        <slot>
        <div class="fallback"> Coloque sus tarjetas aquí</div>
        </slot>
      </div>
    `
  }
}
//Childrens (each card) are stored into the slot as long as they are defined


//Se crea una condición de fallback (si no existe el componente en el documento, se crea)
if(!customElements.get('card-holder')){
customElements.define('card-holder', CardHolder)
}


/* 
Exclusion from component resolution via compilerOptions.isCustomElement. 

        compilerOptions: {
          // Instructs Vue to skip component resolution for <my-card>
          isCustomElement: (tag) => tag === 'card-holder'
        }

*/

//Este componente se podría usar tanto en vue como en un fichero html desde que se incorpore el script en el fichero html (y el fichero js en la carpeta del proyecto), se puede usar y funciona (necesita ajustes de CSS)