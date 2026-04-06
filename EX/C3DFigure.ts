import Figure from "./Figure";

export default class C3DFigure {
    constructor(private base: Figure, private depth: number) {}

    volume(): number {
        return this.base.square() * this.depth;
    }
}
