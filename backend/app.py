"""CloudOps360 API (middle tier). Reads from MySQL and returns the shapes the React UI expects.
No value here is fetched from AWS; connect real collectors to fill the tables."""
import os, time
import pymysql
from pymysql.cursors import DictCursor
from flask import Flask, jsonify, request, Response, g
from flask_cors import CORS
from prometheus_client import Counter, Histogram, generate_latest, CONTENT_TYPE_LATEST

app = Flask(__name__)
CORS(app)
DB = dict(
    host=os.environ.get("DB_HOST", "db"),
    port=int(os.environ.get("DB_PORT", "3306")),
    user=os.environ.get("DB_USER", "cloudops"),
    password=os.environ.get("DB_PASSWORD", "cloudops"),
    database=os.environ.get("DB_NAME", "cloudops360"),
    connect_timeout=5,
)
REQS = Counter("cloudops_http_requests_total", "HTTP requests", ["endpoint", "status"])
LAT = Histogram("cloudops_http_request_seconds", "Request latency", ["endpoint"])


def query(sql, args=None):
    conn = pymysql.connect(cursorclass=DictCursor, **DB)
    try:
        with conn.cursor() as cur:
            cur.execute(sql, args)
            return list(cur.fetchall())
    finally:
        conn.close()


@app.before_request
def _start(): g.t = time.time()


@app.after_request
def _record(resp):
    ep = request.endpoint or "unknown"
    REQS.labels(ep, resp.status_code).inc()
    LAT.labels(ep).observe(time.time() - g.get("t", time.time()))
    return resp


@app.get("/metrics")
def prom(): return Response(generate_latest(), mimetype=CONTENT_TYPE_LATEST)


@app.get("/api/health")
def health():
    query("SELECT 1")
    return jsonify(status="ok")


@app.get("/api/resources")
def resources():
    rows = query("SELECT id, name, type, region, environment, status, CAST(cost AS DOUBLE) AS cost, tagged FROM resources ORDER BY id")
    for r in rows:  # MySQL returns TINYINT for booleans
        r["tagged"] = None if r["tagged"] is None else bool(r["tagged"])
    return jsonify(rows)


@app.get("/api/metrics")
def metrics():
    return jsonify(
        usage=query("SELECT t, cpu, memory, network FROM metric_samples ORDER BY ord"),
        services=query("SELECT name, CAST(uptime AS DOUBLE) AS uptime, status FROM services ORDER BY id"),
        apis=query("SELECT name, status, latency FROM api_status ORDER BY id"),
        alerts=query("SELECT id, level, message, `time` FROM alerts ORDER BY id"),
    )


@app.get("/api/costs")
def costs():
    budget = query("SELECT v FROM settings WHERE k='monthly_budget'")
    return jsonify(
        budget=float(budget[0]["v"]) if budget else 0,
        monthly=query("SELECT month, CAST(cost AS DOUBLE) AS cost FROM monthly_costs ORDER BY ord"),
        byService=query("SELECT type AS name, CAST(SUM(cost) AS DOUBLE) AS cost FROM resources GROUP BY type ORDER BY cost DESC"),
        byEnvironment=query("SELECT environment AS name, CAST(SUM(cost) AS DOUBLE) AS cost FROM resources GROUP BY environment ORDER BY cost DESC"),
    )


@app.get("/api/deployments")
def deployments():
    return jsonify(query("SELECT id, app, environment, status, DATE_FORMAT(deployed_at,'%Y-%m-%d %H:%i') AS date, `commit`, message FROM deployments ORDER BY deployed_at DESC"))


@app.get("/api/security")
def security():
    iam = query("SELECT users, roles, mfa_enabled AS mfaEnabled FROM iam_summary LIMIT 1")
    return jsonify(connected=False, iam=iam[0] if iam else None, alerts=[])


@app.errorhandler(pymysql.MySQLError)
def db_error(e):
    return jsonify(error="database unavailable"), 503
