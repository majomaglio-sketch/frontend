export class AuthComposer{
    type: string;
    sso: string;

    constructor(sso: string){
        this.type = "auth";
        this.sso = sso;
    }
}