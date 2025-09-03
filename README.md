# AWS Bedrock Connection Script

A simple Python script to connect to AWS Bedrock and interact with various AI models including Claude, Llama, and Titan.

## Prerequisites

1. **AWS Account**: You need an AWS account with Bedrock access
2. **AWS Credentials**: Configure your AWS credentials using one of these methods:
   - AWS CLI: `aws configure`
   - Environment variables: `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`
   - IAM roles (if running on EC2)
   - AWS credentials file: `~/.aws/credentials`

3. **Bedrock Permissions**: Ensure your AWS user/role has the necessary permissions:
   ```json
   {
       "Version": "2012-10-17",
       "Statement": [
           {
               "Effect": "Allow",
               "Action": [
                   "bedrock:ListFoundationModels",
                   "bedrock:InvokeModel"
               ],
               "Resource": "*"
           }
       ]
   }
   ```

## Installation

1. Install the required dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Make sure you have access to Bedrock models in your AWS region.

## Usage

### Basic Usage

Run the script to test all available models:

```bash
python bedrock.py
```

### Using the BedrockClient Class

```python
from bedrock import BedrockClient

# Initialize the client
bedrock = BedrockClient(region_name='us-east-1')

# List available models
models = bedrock.list_models()
print(models)

# Use Claude
response = bedrock.invoke_claude("What is machine learning?")
print(response)

# Use Llama
response = bedrock.invoke_llama("Explain neural networks")
print(response)

# Use Titan
response = bedrock.invoke_titan("What is deep learning?")
print(response)
```

## Available Models

The script supports the following model families:

- **Claude** (Anthropic): `anthropic.claude-3-sonnet-20240229-v1:0`
- **Llama** (Meta): `meta.llama2-13b-chat-v1`
- **Titan** (Amazon): `amazon.titan-text-express-v1`

## Configuration

You can customize the script by:

1. **Changing the region**: Modify the `region_name` parameter when initializing `BedrockClient`
2. **Adjusting model parameters**: Modify temperature, max tokens, etc. in the invoke methods
3. **Using different models**: Change the `model_id` parameter in the invoke methods

## Error Handling

The script includes comprehensive error handling for:
- Missing AWS credentials
- Invalid region names
- Model invocation errors
- Network connectivity issues

## Troubleshooting

1. **Credentials Error**: Make sure your AWS credentials are properly configured
2. **Region Error**: Ensure Bedrock is available in your specified region
3. **Permission Error**: Check that your AWS user/role has the necessary Bedrock permissions
4. **Model Not Found**: Verify that the model ID is correct and available in your region

## License

This script is provided as-is for educational and development purposes.
