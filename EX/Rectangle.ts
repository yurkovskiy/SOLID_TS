import Figure from "./Figure";

export default class Rectangle implements Figure {
    constructor(private width: number, private height: number) { }

    length(): number {
        return 2 * (this.width + this.height);
    }

    square(): number {
        return this.height * this.width;
    }
}
