import app as m

def client(monkeypatch, rows):
    monkeypatch.setattr(m, "query", lambda *a, **k: rows)
    return m.app.test_client()

def test_health(monkeypatch):
    assert client(monkeypatch, [{"1": 1}]).get("/api/health").status_code == 200

def test_resources_tagged_is_boolean(monkeypatch):
    row = dict(id=1, name="x", type="EC2", region="r", environment="Production", status="running", cost=1.0, tagged=1)
    assert client(monkeypatch, [row]).get("/api/resources").get_json()[0]["tagged"] is True

def test_costs_shape(monkeypatch):
    data = client(monkeypatch, [{"v": "2500", "month": "Jul", "cost": 1.0, "name": "EC2"}]).get("/api/costs").get_json()
    assert data["budget"] == 2500 and {"monthly", "byService", "byEnvironment"} <= data.keys()

def test_metrics_shape(monkeypatch):
    data = client(monkeypatch, []).get("/api/metrics").get_json()
    assert {"usage", "services", "apis", "alerts"} <= data.keys()

def test_prometheus_endpoint(monkeypatch):
    c = client(monkeypatch, [])
    c.get("/api/metrics")  # generate at least one counted request
    assert b"cloudops_http_requests_total" in c.get("/metrics").data
