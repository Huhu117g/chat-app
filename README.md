# chat-app

## Private study rooms and calls

Open **Profile** and choose **Join Room**, then join with the same room ID and a name on both devices. Room members can send messages and start a voice or video call. The other member sees a “Study time!” popup with **Accept** and **Reject** buttons.

After joining a room, the call-setup dialog asks for notification, microphone, and camera permission one step at a time. Microphone permission enables voice calls; camera permission additionally enables video calls. Calls ring and show the Accept/Reject popup while the page is open. When the page is backgrounded, browser notifications can alert you (subject to browser and system notification settings).

Calls need a secure browser context (HTTPS or localhost). A browser-only page cannot ring a phone when it is closed or suspended by the operating system; that requires a push-notification service and platform setup beyond this client.