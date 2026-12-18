variable "aws_region" {
  type    = string
  default = "ap-south-1"
}

variable "project" {
  type    = string
  default = "cloudops360"
}

variable "vpc_cidr" {
  type    = string
  default = "10.0.0.0/16"
}

variable "public_subnet_cidrs" {
  type    = list(string)
  default = ["10.0.1.0/24", "10.0.2.0/24"]
}

variable "private_subnet_cidrs" {
  type    = list(string)
  default = ["10.0.11.0/24", "10.0.12.0/24"]
}

variable "admin_cidr" {
  type        = string
  description = "Your public IP as x.x.x.x/32 for SSH"
}

variable "key_name" {
  type        = string
  default     = ""
  description = "Existing EC2 key pair name (optional)"
}

variable "instance_type" {
  type    = string
  default = "t3.small"
}

variable "db_instance_class" {
  type    = string
  default = "db.t3.micro"
}

variable "db_name" {
  type    = string
  default = "cloudops360"
}

variable "db_username" {
  type    = string
  default = "cloudops"
}

variable "db_password" {
  type      = string
  sensitive = true
}

variable "repo_url" {
  type        = string
  description = "HTTPS URL of your GitHub repo"
}

variable "repo_branch" {
  type    = string
  default = "main"
}
