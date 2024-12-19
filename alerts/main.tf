terraform {
  required_version = ">= 1.8.5"
  required_providers {
    elasticstack = {
      source  = "elastic/elasticstack"
      version = "~>0.11"
    }
  }
  backend "s3" {
    bucket         = "eqx-infrastructure-terraform"
    region         = "us-east-1"
    dynamodb_table = "eqx_infrastructure_terraform"
    encrypt        = true
    assume_role = {
      role_arn = "arn:aws:iam::813561490937:role/terraform-backend-role"
    }
  }
}
module "global_static_vars" {
  source = "github.com/equinox-platformx/terraform-modules.git//global_static_vars"
}
locals {
  alert_yaml       = yamldecode(file("alerts.yml"))
  elastic_endpoint = try(local.alert_yaml["elastic_endpoint"],module.global_static_vars.kibana_endpoint["production"])
}
provider "elasticstack" {
  kibana {
    #  Uses the environmental variable KIBANA_API_KEY to define access.
    endpoints = [local.elastic_endpoint]
    insecure = true
  }
}
module "alert_configuration" {
  source = "github.com/equinox-platformx/terraform-modules.git//application_modules/apm_monitoring"
  jenkins_yaml = try(yamldecode(file("../infrastructure/jenkins.yml")),{})
  alert_yaml = local.alert_yaml
}