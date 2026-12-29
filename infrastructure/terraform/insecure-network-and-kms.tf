# Intentionally insecure Terraform networking, KMS, EBS, and CloudTrail fixture.

# RG-INF-017: KMS customer-managed key without automatic key rotation
resource "aws_kms_key" "no_rotation" {
  description         = "RepoGuard lab key without rotation"
  enable_key_rotation = false
}

# RG-INF-018: Unencrypted EBS volume
resource "aws_ebs_volume" "unencrypted_data" {
  availability_zone = "us-east-1a"
  size              = 40
  encrypted         = false
}

# RG-INF-019: Security group exposing RDP (3389) and PostgreSQL (5432) to 0.0.0.0/0
resource "aws_security_group" "open_admin_ports" {
  name = "repoguard-open-rdp-postgres"
  ingress {
    from_port   = 3389
    to_port     = 3389
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
  ingress {
    from_port   = 5432
    to_port     = 5432
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

# RG-INF-020: CloudTrail logging disabled with multi-region audit disabled
resource "aws_cloudtrail" "disabled_audit" {
  name                       = "repoguard-disabled-trail"
  s3_bucket_name             = "repoguard-audit-logs-example"
  enable_logging             = false
  is_multi_region_trail      = false
  enable_log_file_validation = false
}
