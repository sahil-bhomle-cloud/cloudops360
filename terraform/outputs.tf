output "app_url"        { value = "http://${module.compute.alb_dns_name}" }
output "alb_dns_name"   { value = module.compute.alb_dns_name }
output "ec2_public_ip"  { value = module.compute.instance_public_ip }
output "rds_endpoint"   { value = module.database.address }
output "vpc_id"         { value = module.network.vpc_id }
