import Message from "./Message";
import MessageSender from "./MessageSender";

export default class WhatsAppMessageSender implements MessageSender {
    sendMessage(message: Message): void {
        this.sendMessageViaWhatsApp(message);
    }
    private sendMessageViaWhatsApp(message: Message): void {
        console.log(`Sending message ${message.getText()} via WhatsApp`);
    }
}
