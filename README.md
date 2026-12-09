# chat-app

## Private study rooms and calls

Open **Profile** and choose **Join Room**, then join with the same room ID and a name on both devices. Room members can send messages and start a voice or video call. The other member sees a “Study time!” popup with **Accept** and **Reject** buttons.

After joining a room, the call-setup dialog asks for notification, microphone, and camera permission one step at a time. Microphone permission enables voice calls; camera permission additionally enables video calls. Calls ring and show the Accept/Reject popup while the page is open. When the page is backgrounded, service-worker notifications can alert you and offer Accept/Reject actions (subject to browser and system notification settings). Keep the room open in a browser tab to receive calls; this static site cannot wake a closed page.

Calls need a secure browser context (HTTPS or localhost). WebRTC uses public STUN servers; some restrictive networks require a TURN relay server, which must be configured for those networks.