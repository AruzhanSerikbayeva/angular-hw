import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'ABOUT ME';
  mission = 'I love building amazing applications!';
  likes = 0;            // счётчик лайков
  showMessage = false;  // для кнопки "Show Appreciation Message"
  visitorName = '';
  email = '';
  subscribed = false;
  cvUrl = 'assets/CV.pdf'; // путь к CV

  // Метод для кнопки Like
  like() {
    this.likes++;
  }

  // Метод для кнопки Show Appreciation Message
  toggleMessage() {
    this.showMessage = !this.showMessage;
  }

  // Метод подписки по e-mail
  subscribe() {
    if (this.email) {
      this.subscribed = true;
    }
  }
}

