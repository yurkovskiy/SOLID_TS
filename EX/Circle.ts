import Figure from "./Figure";

export default class Circle implements Figure {
    constructor(private radius: number) {}

    length(): number {
        return 2 * Math.PI * this.radius;
    }

    square(): number {
        return Math.PI * Math.pow(this.radius, 2);
    }
}
