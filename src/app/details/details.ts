import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ContactService } from '../contact.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './details.html',
})
export class Details implements OnInit {

  contact: any;

  constructor(
    private route: ActivatedRoute,
    private contService: ContactService
  ) {}

 ngOnInit(): void {
  const id = Number(this.route.snapshot.paramMap.get('id'));
  this.contact = this.contService.getContactById(id);

  if (!this.contact) {
    console.error('Contact not found');
  }
}
}