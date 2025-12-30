import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../contact.service';

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit.html',
  styleUrl: './edit.css'
})
export class Edit implements OnInit {

  contact: any = {
    id: 0,
    fname: '',
    lname: '',
    email: '',
    address: '',
    contact: []
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private contService: ContactService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const data = this.contService.getContactById(id);

    if (data) {
      this.contact = { ...data };
    }
  }

  updateContact() {
    this.contService.updateContact(this.contact);
    this.router.navigate(['/list']);
  }
}
