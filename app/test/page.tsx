/*
import { client } from "@/lib/sanity";

export default async function CheckEnv() {
    console.log("Project:", process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);
    console.log("Dataset:", process.env.NEXT_PUBLIC_SANITY_DATASET);
    const testQuery = `*[_type == "post"]`;
    const posts = await client.fetch(testQuery);
    console.log(posts);
    return (
        <pre>
            {JSON.stringify({
                posts
            }, null)}
        </pre>
    );
}*/