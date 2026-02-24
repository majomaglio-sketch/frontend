export class CreateTweetComposer{
    type: string;
    tweet: string;

    constructor(tweet: string){
        this.type = "createTweet";
        this.tweet = tweet;
    }
}