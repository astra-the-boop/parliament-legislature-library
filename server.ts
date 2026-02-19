import {WebClient} from "@slack/web-api";

const client = new WebClient(process.env.SLACK_TOKEN);

type ListResponse = {
    ok: boolean;
    lists: any[]
}

async function getLists(){
    const result = await client.apiCall("lists.list") as ListResponse;

    if(!result.ok){
        throw new Error("Failed to fetch list");
    }

    return result.lists;
}