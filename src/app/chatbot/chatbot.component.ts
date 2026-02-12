import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-chatbot',
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css']
})
export class ChatbotComponent implements OnInit {

  ngOnInit(): void {
    const script1 = document.createElement('script');
    script1.innerHTML = `
      window.chatbaseConfig = {
        chatbotId: "ANavdEH2X2fgU0o64Cjew",
      };
    `;
    document.body.appendChild(script1);

    const script2 = document.createElement('script');
    script2.src = "https://www.chatbase.co/embed.min.js";
    script2.defer = true;
    document.body.appendChild(script2);
  }

}
