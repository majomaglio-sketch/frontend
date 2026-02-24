export default class UpdateSettingsComposer{
    type: string;
    email: string;
    motto: string;
    allowFollow: number;
    allowFriendsRequest: number;
    allowTrade: number;
    allowMimic: number;
    
    constructor(email: string, motto: string, allowFollow: number, allowFriendsRequest: number, allowTrade: number, allowMimic: number){
        this.type = "updateSettings";
        this.email = email;
        this.motto = motto;
        
        this.allowFollow = allowFollow;
        this.allowFriendsRequest = allowFriendsRequest;
        this.allowTrade = allowTrade;
        this.allowMimic = allowMimic;
    }
}