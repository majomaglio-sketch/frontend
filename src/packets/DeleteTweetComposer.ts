export class DeleteTweetComposer{
    type: string;
    id: number;

    constructor(id: number){
        this.type = "deleteTweet";
        this.id = id;
    }
}