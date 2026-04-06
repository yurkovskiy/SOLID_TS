import Message from "./Message";

export default class NoticeBoard {
    private display(str: string): void {
        console.log(`*** ${str} ***`);
    }

    public showMessage(message: Message): void {
        this.display(message.getText());        
    }
}
