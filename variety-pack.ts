const html = String.raw;

export enum Color {
  Red = "red",
  Green = "green",
  Blue = "blue",
}

/**
 * This is used to demonstrate Storybook type inference.
 * @attr {boolean} [approved=false] - Is it approved?
 * @attr {Color} [color=Color.Red] - a color
 * @attr {Color[]} [colors=[]] - a list of colors
 * @attr {Date} [date=new Date()] - a date
 * @attr {File|null} [file=null] - a file
 * @attr {number} [number=0] - a number
 * @attr {text} [text=""] - a string
 */
class VarietyPack extends HTMLElement {
  approved = false;
  color: Color = Color.Red;
  colors: Color[] = [];
  date = new Date();
  file: File | null = null;
  number = 0;
  text = "";
  /*
    inlineCheck: { control: "inline-check", options: ["Red", "Green", "Blue"] },
    inlineRadio: { control: "inline-radio", options: ["Red", "Green", "Blue"] },
    multiSelect: { control: "multi-select", options: ["Red", "Green", "Blue"] },
    number: { control: "number" },
    object: { control: "object" },
    range: { control: { type: "range", min: 10, max: 90, step: 10 } },
    radio: { control: "radio", options: ["Red", "Green", "Blue"] },
    select: { control: "select", options: ["Red", "Green", "Blue"] },
  */

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  static get observedAttributes() {
    return ["approved", "color", "colors", "date", "file", "number", "text"];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(_name, _oldValue, _newValue) {
    this.render();
  }

  render() {
    this.shadowRoot!.innerHTML = html`
      <div>approved = ${this.approved}</div>
      <div>color = ${this.color}</div>
      <div>colors = ${this.colors}</div>
      <div>date = ${this.date}</div>
      <div>file = ${this.file}</div>
      <div>number = ${this.number}</div>
      <div>text = ${this.text}</div>
    `;
  }
}

customElements.define("variety-pack", VarietyPack);
