import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ContactService } from '../contact.service';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit {

  contactList: any[] = [];
  searchText: string = '';

  constructor(
    private contService: ContactService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.contactList = this.contService.getContact();
  }


  get filteredContacts() {
    return this.contactList.filter(cont =>
      this.searchText === '' ||
      (
        cont.fname + ' ' + cont.lname + ' ' + cont.email + ' ' + cont.address + ' ' + cont.contacts
       ).toLowerCase().includes(this.searchText.toLowerCase())

    );
  }


  delete(id: number) {
    this.contService.deleteContact(id);
    this.contactList = this.contService.getContact();
    alert("Contact Deleted")
  }

 viewDetails(id: any) {
  if (!id) {
    console.error('ID not found');
    return;
  }
  this.router.navigate(['/details', id]);
}

editContact(id: any) {
  if (!id) {
    console.error('ID not found');
    return;
  }
  this.router.navigate(['/edit', id]);
}


}
