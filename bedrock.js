const { BedrockAgentRuntimeClient, RetrieveCommand } = require('@aws-sdk/client-bedrock-agent-runtime');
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

async function askKnowledgeBase(client, knowledgeBaseId, prompt) {
    /**
     * Simple function to ask your knowledge base a question
     */
    try {
        const command = new RetrieveCommand({
            knowledgeBaseId: knowledgeBaseId,
            retrievalQuery: {
                text: prompt
            },
            retrievalConfiguration: {
                vectorSearchConfiguration: {
                    numberOfResults: 5
                }
            }
        });

        const response = await client.send(command);
        return response;
    } catch (error) {
        console.error(`Error asking knowledge base: ${error}`);
        return null;
    }
}

// Example usage
async function main() {
    // Connect to Bedrock knowledge base
    const kbClient = connectToKnowledgeBase();
    
    if (kbClient) {
        // Get knowledge base ID from environment variable
        const knowledgeBaseId = process.env.KB_ID;
        
        // Ask your knowledge base
        const response = await askKnowledgeBase(kbClient, knowledgeBaseId, "What is Game Theory?");
        console.log("Knowledge base response:");
        
        if (response && response.retrievalResults) {
            for (const result of response.retrievalResults) {
                console.log(`Result: ${result.content.text} \n\n ================= \n\n`);
            }
        } else {
            console.log("No results found");
        }
    }
}

main();