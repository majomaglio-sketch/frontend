export default class UpdatePasswordComposer{
    type: string;
    actual_password: string;
    new_password: string;

    constructor(actualPassword: string, newPassword: string){
        this.type = "updatePassword";
        this.actual_password = actualPassword;
        this.new_password = newPassword;
    }
}