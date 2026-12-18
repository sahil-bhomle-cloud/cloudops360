module "network" {
  source               = "./modules/network"
  name                 = var.project
  vpc_cidr             = var.vpc_cidr
  public_subnet_cidrs  = var.public_subnet_cidrs
  private_subnet_cidrs = var.private_subnet_cidrs
}

module "security" {
  source     = "./modules/security"
  name       = var.project
  vpc_id     = module.network.vpc_id
  admin_cidr = var.admin_cidr
}

module "database" {
  source             = "./modules/database"
  name               = var.project
  private_subnet_ids = module.network.private_subnet_ids
  db_sg_id           = module.security.db_sg_id
  instance_class     = var.db_instance_class
  db_name            = var.db_name
  username           = var.db_username
  password           = var.db_password
}

module "compute" {
  source            = "./modules/compute"
  name              = var.project
  vpc_id            = module.network.vpc_id
  public_subnet_ids = module.network.public_subnet_ids
  alb_sg_id         = module.security.alb_sg_id
  app_sg_id         = module.security.app_sg_id
  instance_type     = var.instance_type
  key_name          = var.key_name
  repo_url          = var.repo_url
  repo_branch       = var.repo_branch
  db_host           = module.database.address
  db_name           = var.db_name
  db_user           = var.db_username
  db_password       = var.db_password
}
