import { Component } from '@angular/core';
import { ContactService } from '../contact.service';
import { FormArray, FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { form } from '@angular/forms/signals';

import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule, RouterModule, CommonModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {

  contactForm !: FormGroup;

  constructor(private contService: ContactService) { }

  ngOnInit() {
    this.contactForm = new FormGroup({
      fname: new FormControl('', [Validators.required]),
      lname: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      address: new FormControl('', [Validators.required]),
      contacts: new FormArray([
        new FormControl('', Validators.required)
      ])
    });
  }
  get contacts() {
    return this.contactForm.get('contacts') as FormArray;
  }

  addContact() {
    this.contacts.push(new FormControl('', Validators.required))
  }


  removecontacts(index: number){
    this.contacts.removeAt(index);
  
  }

  onSubmit() {
    this.contService.addContact(this.contactForm.value);
    this.contactForm.reset();
    alert("contact added")
  }


}
