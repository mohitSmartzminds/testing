# Clean baseline Terraform configuration for false-positive testing
resource "aws_kms_key" "clean_key" {
  description         = "Clean KMS key with rotation enabled"
  enable_key_rotation = true
}

resource "aws_s3_bucket" "clean_bucket" {
  bucket = "repoguard-clean-private-bucket-example"
}

resource "aws_s3_bucket_public_access_block" "clean_bucket_block" {
  bucket                  = aws_s3_bucket.clean_bucket.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_server_side_encryption_configuration" "clean_bucket_sse" {
  bucket = aws_s3_bucket.clean_bucket.id
  rule {
    apply_server_side_encryption_by_default {
      kms_master_key_id = aws_kms_key.clean_key.arn
      sse_algorithm     = "aws:kms"
    }
  }
}

resource "aws_ebs_volume" "clean_ebs" {
  availability_zone = "us-east-1a"
  size              = 40
  encrypted         = true
  kms_key_id        = aws_kms_key.clean_key.arn
}
