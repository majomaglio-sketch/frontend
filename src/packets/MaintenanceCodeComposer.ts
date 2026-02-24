export class MaintenanceCodeComposer{
    type: string;
    code: string;

    constructor(code: string){
        this.type = "maintenanceCode";
        this.code = code;
    }
}