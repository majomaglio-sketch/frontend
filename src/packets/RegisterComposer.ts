export class RegisterComposer{
    type: string;
    username: string;
    email: string;
    password: string;
    figure: string;

    constructor(username: string, email: string, password: string, figure: string){
        this.type = "register";
        this.username = username;
        this.email = email;
        this.password = password;
        this.figure = figure;
    }
}