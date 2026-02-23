import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LegalNoticeComponent } from './layout/legal-notice/legal-notice.component';
import { RegistrationComponent } from './features/registration/registration.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,LegalNoticeComponent,RegistrationComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'hackathon-bisa';
}
