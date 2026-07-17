import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-approval-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatTooltipModule
  ],
  templateUrl: './approval-dashboard.html',
  styleUrl: './approval-dashboard.scss',
})
export class ApprovalDashboard {
  pending: any[] = [];
  displayedColumns: string[] = ['employeeId', 'startDate', 'endDate', 'reason', 'actions'];
  private base = environment.api.leaveApi;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.http.get<any[]>(`${this.base}/approval/pending`).subscribe({
      next: (d) => (this.pending = d),
      error: (err) => {
        console.error('Error loading approvals', err);
        this.pending = [];
      }
    });
  }

  approve(leaveId: string) {
    console.log('Approve clicked:', leaveId);
    this.http.post(`${this.base}/approval/approve`, { leaveId }).subscribe({
      next: () => this.load(),
      error: (err) => console.error('Error approving leave', err)
    });
  }

  reject(leaveId: string) {
    console.log('Reject clicked:', leaveId);
    this.http.post(`${this.base}/approval/reject`, { leaveId }).subscribe({
      next: () => this.load(),
      error: (err) => console.error('Error rejecting leave', err)
    });
  }
}
