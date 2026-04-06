import EmailMessageSender from "./EmailMessageSender";
import Message from "./Message";
import MessageSender from "./MessageSender";
import NotificationSystem from "./NotificationSystem";

let emailSender: MessageSender = new EmailMessageSender();
let ns: NotificationSystem = new NotificationSystem(emailSender);

let message: Message = new Message("Some cool Message");
ns.notifyAll(message);
