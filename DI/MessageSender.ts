import Message from "./Message";

export default interface MessageSender {
    sendMessage(message: Message): void;
}
