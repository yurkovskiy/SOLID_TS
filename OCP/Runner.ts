import Message from "./Message";
import DateMessage from "./DateMessage";
import NoticeBoard from "./NoticeBoard";

let mess: Message = new Message("Simple Message");
let dmess: DateMessage = new DateMessage("Date Message");

let nb: NoticeBoard = new NoticeBoard();

nb.showMessage(mess);
nb.showMessage(dmess);
