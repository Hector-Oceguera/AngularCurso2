import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  template: `
  <div>
  <form class="form">
     <input type="email" placeholder="Teclea tu email">
     <input type="text" placeholder="Teclea tu Usuario" requerido>
     <button type="button">Enviar datos</button>
  </form>
    <p>
      login works!
    </p>
  `,
  styles: `
  
  .form{
  background-color:orange;
  color:"blue";
  }
  
  `
})
export class Login {

}
