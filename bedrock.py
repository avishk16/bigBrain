# simple script to search form bedrock
import boto3
import json
import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Get credentials from environment variables
AWS_ACCESS_KEY_ID = os.getenv('AWS_ACCESS_KEY_ID')
AWS_SECRET_ACCESS_KEY = os.getenv('AWS_SECRET_ACCESS_KEY')


def connect_to_knowledge_base(region='us-east-1'):
    """
    Simple function to connect to Bedrock knowledge base
    """
    try:
        client = boto3.client(
            'bedrock-agent-runtime',
            aws_access_key_id=AWS_ACCESS_KEY_ID,
            aws_secret_access_key=AWS_SECRET_ACCESS_KEY,
            region_name=region
        )
        print(f"Connected to Bedrock knowledge base in {region}")
        return client
    except Exception as e:
        print(f"Error connecting to knowledge base: {e}")
        return None

def ask_knowledge_base(client, knowledge_base_id, prompt):
    """
    Simple function to ask your knowledge base a question
    """
    try:
        response = client.retrieve(
            knowledgeBaseId=knowledge_base_id,
            retrievalQuery={
                'text': prompt
            },
            retrievalConfiguration={
                'vectorSearchConfiguration': {
                    'numberOfResults': 5
                }
            }
        )
        return response
    except Exception as e:
        print(f"Error asking knowledge base: {e}")
        return None


# Example usage
if __name__ == "__main__":
    # Connect to Bedrock knowledge base
    kb_client = connect_to_knowledge_base()
    
    if kb_client:
        # Get knowledge base ID from environment variable
        knowledge_base_id = os.getenv('KB_ID')
        
        # Ask your knowledge base
        response = ask_knowledge_base(kb_client, knowledge_base_id, "What is Game Theory?")
        print(f"Knowledge base response:")
       
        for result in response.get('retrievalResults', []):
            print(f"Result: {result['content']['text']} \n\n ================= \n\n")
        
