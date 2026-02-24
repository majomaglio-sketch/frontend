export class LoginComposer{
    type: string;
    username: string;
    password: string;

    constructor(username: string, password: string){
        this.type = "login";
        this.username = username;
        this.password = password;
    }
}