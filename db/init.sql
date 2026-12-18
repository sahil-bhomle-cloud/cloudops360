-- SAMPLE seed data (MySQL 8) so the stack shows something on first boot. Replace with real collector output.
CREATE TABLE resources (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL, type VARCHAR(30) NOT NULL, region VARCHAR(30) NOT NULL, environment VARCHAR(30) NOT NULL, status VARCHAR(20) NOT NULL, cost DECIMAL(10,2) NOT NULL, tagged BOOLEAN);
CREATE TABLE metric_samples (ord INT PRIMARY KEY, t VARCHAR(10), cpu INT, memory INT, network INT);
CREATE TABLE services (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100), uptime DECIMAL(5,2), status VARCHAR(20));
CREATE TABLE api_status (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100), status VARCHAR(20), latency INT);
CREATE TABLE alerts (id INT AUTO_INCREMENT PRIMARY KEY, level VARCHAR(20), message VARCHAR(255), `time` VARCHAR(30));
CREATE TABLE monthly_costs (ord INT PRIMARY KEY, month VARCHAR(10), cost DECIMAL(10,2));
CREATE TABLE settings (k VARCHAR(50) PRIMARY KEY, v VARCHAR(255));
CREATE TABLE deployments (id INT AUTO_INCREMENT PRIMARY KEY, app VARCHAR(100), environment VARCHAR(30), status VARCHAR(20), deployed_at DATETIME, `commit` VARCHAR(20), message VARCHAR(255));
CREATE TABLE iam_summary (users INT, roles INT, mfa_enabled INT);

INSERT INTO resources (name,type,region,environment,status,cost,tagged) VALUES
('api-gateway-01','EC2','us-east-1','Production','running',142.40,true),('web-asg-02','EC2','us-east-1','Production','running',218.90,true),
('orders-db','RDS','us-east-1','Production','running',389.50,true),('analytics-warehouse','RDS','eu-west-1','Production','warning',512.00,false),
('assets-bucket','S3','us-east-1','Production','running',38.20,true),('backup-archive','S3','eu-west-1','Production','running',61.70,true),
('image-resizer','Lambda','us-west-2','Staging','running',12.30,false),('payments-worker','Lambda','us-east-1','Production','running',27.80,true),
('staging-api','EC2','us-west-2','Staging','stopped',64.10,false),('staging-db','RDS','us-west-2','Staging','running',131.60,true),
('dev-sandbox','EC2','ap-south-1','Development','stopped',22.40,false),('dev-queue','SQS','ap-south-1','Development','running',4.90,false),
('cdn-distribution','CloudFront','global','Production','running',96.30,true),('eks-core','EKS','us-east-1','Production','running',274.00,true);

INSERT INTO metric_samples VALUES (0,'00:00',46,62,38),(1,'02:00',54,65,48),(2,'04:00',60,67,55),(3,'06:00',62,66,57),(4,'08:00',56,64,52),(5,'10:00',48,62,45),
(6,'12:00',40,59,38),(7,'14:00',33,57,30),(8,'16:00',30,55,27),(9,'18:00',35,54,31),(10,'20:00',42,56,40),(11,'22:00',50,59,47);
INSERT INTO services (name,uptime,status) VALUES ('Auth service',99.99,'operational'),('Billing service',99.95,'operational'),('Reporting service',99.20,'degraded'),('Notification service',100,'operational');
INSERT INTO api_status (name,status,latency) VALUES ('GET /resources','healthy',82),('GET /metrics','healthy',117),('POST /deployments','degraded',460),('GET /costs','healthy',95);
INSERT INTO alerts (level,message,time) VALUES ('warning','analytics-warehouse CPU above 80% for 15 minutes','12m ago'),('info','Deployment checkout-web v2.4.1 completed','48m ago'),('critical','POST /deployments p95 latency above threshold','2h ago');
INSERT INTO monthly_costs VALUES (0,'Jul',1710),(1,'Aug',1820),(2,'Sep',1905),(3,'Oct',2010),(4,'Nov',2145),(5,'Dec',2196);
INSERT INTO settings VALUES ('monthly_budget','2500');
INSERT INTO deployments (app,environment,status,deployed_at,`commit`,message) VALUES
('checkout-web','Production','success','2026-12-17 09:42','9f3c1ab','Fix cart rounding'),('orders-api','Production','success','2026-12-16 17:05','b72e4d0','Add idempotency keys'),
('reports-service','Staging','failed','2026-12-16 14:20','c01aa57','Upgrade pandas'),('auth-service','Production','success','2026-12-15 11:12','4de98f2','Rotate signing keys'),
('image-resizer','Staging','in_progress','2026-12-17 10:03','7a6b2c9','Switch to arm64'),('dev-portal','Development','success','2026-12-14 16:48',NULL,NULL);
INSERT INTO iam_summary VALUES (14,22,11);
