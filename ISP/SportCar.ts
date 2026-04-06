import FastVehicle from "./FastVehicle";
import Vehicle from "./Vehicle";


class SportCar implements Vehicle, FastVehicle {
    drive(): void {
        console.log("is driving");
    }
    drift(): void {
        console.log("is drifting");
    }
}
