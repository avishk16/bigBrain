const { BedrockAgentRuntimeClient, RetrieveCommand, InvokeAgentCommand } = require('@aws-sdk/client-bedrock-agent-runtime');
require('dotenv').config();


// AWS credentials from environment variables
const AWS_ACCESS_KEY_ID = process.env.AWS_ACCESS_KEY_ID;
const AWS_SECRET_ACCESS_KEY = process.env.AWS_SECRET_ACCESS_KEY;

function connectToKnowledgeBase(region = 'us-east-1') {
    /**
     * Simple function to connect to Bedrock knowledge base
     */
    try {
        const client = new BedrockAgentRuntimeClient({
            region: region,
            credentials: {
                accessKeyId: AWS_ACCESS_KEY_ID,
                secretAccessKey: AWS_SECRET_ACCESS_KEY
            }
        });
        console.log(`Connected to Bedrock knowledge base in ${region}`);
        return client;
    } catch (error) {
        console.error(`Error connecting to knowledge base: ${error}`);
        return null;
    }
}

// async function askKnowledgeBase(client, knowledgeBaseId, prompt) {
//     /**
//      * Simple function to ask your knowledge base a question
//      */
//     try {
//         const command = new RetrieveCommand({
//             knowledgeBaseId: knowledgeBaseId,
//             retrievalQuery: {
//                 text: prompt
//             },
//             retrievalConfiguration: {
//                 vectorSearchConfiguration: {
//                     numberOfResults: 5
//                 }
//             }
//         });

//         const response = await client.send(command);
//         return response;
//     } catch (error) {
//         console.error(`Error asking knowledge base: ${error}`);
//         return null;
//     }
// }

async function invokeAgent(client, agentId, agentAliasId, sessionId, prompt) {
    try {
        const command = new InvokeAgentCommand({
            agentId,
            agentAliasId,
            sessionId,
            inputText: prompt
        });

        const response = await client.send(command);

        let finalText = "";

        for await (const event of response.completion) {
            if (event.chunk) {
                finalText += Buffer.from(event.chunk.bytes).toString("utf-8");
            }
        }
        console.log(` response: ${finalText} \n\n ================= \n\n`);
        return finalText;
    } catch (error) {
        console.error(`Error invoking agent: ${error}`);
        return null;
    }
}

// Example usage
async function main() {
    // Connect to Bedrock knowledge base
    const kbClient = connectToKnowledgeBase();
    
    if (kbClient) {
        // Get knowledge base ID and agent ID from environment variables
    
        const agentId = process.env.AGENT_ID;
        const agentAliasId = process.env.AGENT_ALIAS_ID;
        const sessionId = process.env.SESSION_ID || 'default-session';
        
       
        // Agentic prompting (if agent ID is provided)
        if (agentId && agentAliasId) {
            console.log("\n=== Agentic Prompting ===");
            const agentResponse = await invokeAgent(kbClient, agentId, agentAliasId, sessionId, "explain game theory it in not more than 100 words");
            console.log("Agent response:");
            
            if (agentResponse && agentResponse.completion) {
                
                return
            } else {
                console.log("No agent response");
            }
        } else {
            console.log("\nNo agent ID provided. Skipping agentic prompting.");
            return
        }
    }
}

main();