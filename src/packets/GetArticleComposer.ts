export class GetArticleComposer{
    type: string;
    id: number;
    
    constructor(id: number){
        this.type = "getArticle";
        this.id = id;
    }
}