import Message from "./Message";

export default class DateMessage extends Message {

    public override getText(): string {
        return `${new Date()} ${super.getText()}`;        
    }
}
