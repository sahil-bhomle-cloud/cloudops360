variable "name"              { type = string }
variable "vpc_id"            { type = string }
variable "public_subnet_ids" { type = list(string) }
variable "alb_sg_id"         { type = string }
variable "app_sg_id"         { type = string }
variable "instance_type"     { type = string }
variable "key_name"          { type = string }
variable "repo_url"          { type = string }
variable "repo_branch"       { type = string }
variable "db_host"           { type = string }
variable "db_name"           { type = string }
variable "db_user"           { type = string }
variable "db_password" {
  type      = string
  sensitive = true
}
