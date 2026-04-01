import { Component } from '@angular/core';
import { SuService } from '../su.service';

import Swal from 'sweetalert2';


@Component({
  selector: 'app-sus-list',
  templateUrl: './sus-list.component.html',
  styleUrls: ['./sus-list.component.css']
})
export class SusListComponent {

  userList: any[] = [];

  constructor(private https: SuService) { }

  ngOnInit(): void {
    this.GetUser();
  }

  // Get all users
  GetUser() {
    this.https.GetsUsers().subscribe((res: any) => {
      this.userList = res;
    });
  }

  // Delete user with alert
  deleteUser(id: number) {

    Swal.fire({
      title: 'Are you sure?',
      text: "You want to delete this user!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, Delete'
    }).then((result) => {

      if (result.isConfirmed) {

        this.https.DeleteUser(id).subscribe(() => {

          Swal.fire({
            icon: 'success',
            title: 'Deleted!',
            text: 'User deleted successfully.',
            timer: 1500,
            showConfirmButton: false
          });

          this.GetUser(); // refresh list

        });

      }

    });

  }

}