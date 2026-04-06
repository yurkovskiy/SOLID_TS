import Message from "./Message";
import MessageSender from "./MessageSender";

export default class EmailMessageSender implements MessageSender {
    sendMessage(message: Message): void {
        this.sendMessageViaEmail(message);
    }
    private sendMessageViaEmail(message: Message): void {
        console.log(`Sending message ${message.getText()} via Email`);
    }
}
