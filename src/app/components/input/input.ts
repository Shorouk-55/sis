import { Component, input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FloatLabelModule } from "primeng/floatlabel"
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { Message } from 'primeng/message';


@Component({
  selector: 'app-input',
  imports: [ReactiveFormsModule, FloatLabelModule, InputTextModule, FormsModule, Message],
  templateUrl: './input.html',
  styleUrl: './input.css'
})
export class Input {
  typeInput = input<string>();
  idInput = input<string>();
  control = input<any>();
  labelInput = input<string>();
}
