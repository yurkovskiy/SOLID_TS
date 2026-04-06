class Message {
    constructor(private text: string) {}

    public getText(messType: number): string {
        switch(messType) {
            case 1: {
                return `${new Date()} ${this.text}`;
            }
            default: {
                return this.text;
            }
        }
    }
}

class NoticeBoard {

    private display(str: string): void {
        console.log(`*** ${str} ***`);
    }

    public showMessage(message: Message): void {
        this.display(message.getText(1));
    }
}


let nb: NoticeBoard = new NoticeBoard();
let mess: Message = new Message("Some cool message");

nb.showMessage(mess);
