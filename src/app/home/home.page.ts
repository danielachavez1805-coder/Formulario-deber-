import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonicModule
  ]
})
export class HomePage {

  formulario: FormGroup;

  constructor(private fb: FormBuilder) {

    this.formulario = this.fb.group({

      nombre: ['', Validators.required],

      apellido: ['', Validators.required],

      correo: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ]

    });

  }

  registrar() {

    console.log('=== USUARIO ===');

    console.log(this.formulario.value);

    alert('Usuario registrado');

    this.formulario.reset();

  }

}
