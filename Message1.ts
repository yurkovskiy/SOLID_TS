class Message {
    constructor(private text: string) {}

    public getText(): string {
        return this.text;        
    }
}

class NoticeBoard {

    private display(str: string): void {
        console.log(`*** ${str} ***`);
    }

    public showMessage(message: Message): void {
        this.display(message.getText());        
    }
}


let nb: NoticeBoard = new NoticeBoard();
let mess: Message = new Message("Some cool message");

nb.showMessage(mess);
