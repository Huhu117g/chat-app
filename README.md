# chat-app

## Private study rooms and calls

Search for **private chat** in the dashboard search box, choose **Open private chat**, then join with the same room ID and a name on both devices. Room members can send messages and start a voice or video call. The other member sees a “Study time!” invitation with working **Accept** and **Reject** buttons.

After joining a room, the call-setup dialog asks for notification, microphone, and camera permission one step at a time. Microphone permission enables voice calls; camera permission additionally enables video calls. A ringing tone and in-page Accept/Reject invitation play while the room page is open, and browser notifications can alert you when it is backgrounded.

Calls need a secure browser context (HTTPS or localhost). A browser-only page cannot ring a phone when it is closed or suspended by the operating system; that requires a push-notification service and platform setup beyond this client.