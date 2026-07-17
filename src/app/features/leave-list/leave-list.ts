import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { LeaveRequest } from '../../models/leave.model';
import { LeaveService } from '../../services/leave.service';

@Component({
  selector: 'app-leave-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatChipsModule, MatIconModule, MatCardModule],
  templateUrl: './leave-list.html',
  styleUrl: './leave-list.scss',
})
export class LeaveList {
  constructor(private LeaveService: LeaveService) {}

  leaves: LeaveRequest[] = [];
  displayedColumns: string[] = ['employeeId', 'startDate', 'endDate', 'reason', 'status'];

  ngOnInit() {
    this.LeaveService.getMyLeaves().subscribe({
      next: (x) => (this.leaves = x),
      error: (err) => console.error('Error loading leaves', err)
    });
  }
}
