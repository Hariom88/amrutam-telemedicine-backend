provider "aws" {
  region = "us-east-1"
}

resource "aws_vpc" "amrutam_vpc" {
  cidr_block = "10.0.0.0/16"
  
  tags = {
    Name = "amrutam-vpc"
  }
}

resource "aws_subnet" "public" {
  vpc_id     = aws_vpc.amrutam_vpc.id
  cidr_block = "10.0.1.0/24"
  availability_zone = "us-east-1a"

  tags = {
    Name = "amrutam-public-subnet"
  }
}

resource "aws_subnet" "private" {
  vpc_id     = aws_vpc.amrutam_vpc.id
  cidr_block = "10.0.2.0/24"
  availability_zone = "us-east-1a"

  tags = {
    Name = "amrutam-private-subnet"
  }
}

resource "aws_security_group" "k8s_sg" {
  name        = "amrutam-k8s-sg"
  description = "Allow inbound traffic"
  vpc_id      = aws_vpc.amrutam_vpc.id

  ingress {
    description = "HTTP"
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_eks_cluster" "amrutam_cluster" {
  name     = "amrutam-prod"
  role_arn = aws_iam_role.eks_role.arn

  vpc_config {
    subnet_ids = [aws_subnet.public.id, aws_subnet.private.id]
  }

  depends_on = [
    aws_iam_role_policy_attachment.eks_policy
  ]
}

resource "aws_iam_role" "eks_role" {
  name = "eks-cluster-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Effect = "Allow"
        Principal = {
          Service = "eks.amazonaws.com"
        }
      },
    ]
  })
}

resource "aws_iam_role_policy_attachment" "eks_policy" {
  policy_arn = "arn:aws:iam::aws:policy/AmazonEKSClusterPolicy"
  role       = aws_iam_role.eks_role.name
}
