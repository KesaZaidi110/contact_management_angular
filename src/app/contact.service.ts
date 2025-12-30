import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ContactService {

  contacts: any[] = [];

  constructor() {
    const saved = localStorage.getItem('contacts');
    this.contacts = saved ? JSON.parse(saved) : [];
  }


  private saveToLocalStorage() {
    localStorage.setItem('contacts', JSON.stringify(this.contacts));
  }


  addContact(cont: any) {
    cont.id = Date.now();   
    this.contacts.push(cont);
    this.saveToLocalStorage();
  }


  getContact() {
    return this.contacts;
  }

  
  getContactById(id: number) {
    return this.contacts.find(c => c.id === id);
  }

 
  updateContact(updatedContact: any) {
    const index = this.contacts.findIndex(c => c.id === updatedContact.id);
    if (index !== -1) {
      this.contacts[index] = updatedContact;
      this.saveToLocalStorage();
    }
  }

  deleteContact(id: number) {
    this.contacts = this.contacts.filter(c => c.id !== id);
    this.saveToLocalStorage();
  }
}
