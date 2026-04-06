import C3DFigure from "./C3DFigure";
import Rectangle from "./Rectangle";
import Circle from "./Circle";

const paralelepiped: C3DFigure = new C3DFigure(new Rectangle(10, 20), 10);
const cylinder: C3DFigure = new C3DFigure(new Circle(10), 10);
