output "s3_website_url" {
  value = aws_s3_bucket.frontend.website_endpoint
}

output "api_url" {
  value = aws_api_gateway_integration.lambda_integration.uri
}
