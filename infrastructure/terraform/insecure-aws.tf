# Intentionally insecure Terraform configuration for RepoGuard IaC testing.
# Never apply; credentials and identifiers are strictly synthetic.

provider "aws" {
  region     = "us-east-1"
  # RG-INF-008: Hardcoded cloud credentials in Terraform provider block
  access_key = "AKIAIOSFODNN7EXAMPLE"
  secret_key = "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
}

# RG-INF-009: Publicly readable S3 bucket without encryption or TLS enforcement
resource "aws_s3_bucket" "lab_artifacts" {
  bucket = "repoguard-lab-public-artifacts-example"
  acl    = "public-read"
}

resource "aws_s3_bucket_policy" "public_policy" {
  bucket = aws_s3_bucket.lab_artifacts.id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect    = "Allow"
        Principal = "*"
        Action    = "s3:*"
        Resource  = "${aws_s3_bucket.lab_artifacts.arn}/*"
      }
    ]
  })
}

# RG-INF-010: Overly permissive IAM policy granting full wildcard access
resource "aws_iam_policy" "admin_wildcard" {
  name = "repoguard-lab-wildcard-policy"
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect   = "Allow"
        Action   = "*"
        Resource = "*"
      }
    ]
  })
}

# RG-INF-011: Security group exposing SSH (22) to 0.0.0.0/0
resource "aws_security_group" "open_ssh" {
  name = "repoguard-open-ssh"
  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

# RG-INF-012: Unencrypted RDS instance publicly accessible with hardcoded password
resource "aws_db_instance" "insecure_db" {
  identifier          = "repoguard-lab-db"
  engine              = "postgres"
  instance_class      = "db.t3.micro"
  allocated_storage   = 20
  username            = "dbadmin"
  password            = "TerraformDbPass_NotReal_2026!"
  publicly_accessible = true
  storage_encrypted   = false
}
