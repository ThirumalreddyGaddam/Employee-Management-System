import os

from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS
from pymongo import MongoClient
from pymongo.errors import DuplicateKeyError
from pymongo import ReturnDocument

load_dotenv()

app = Flask(__name__)
CORS(app)

mongo_uri = os.getenv("MONGO_URI")
if not mongo_uri:
    raise RuntimeError("MONGO_URI is not set. Add it to DB/.env")

client = MongoClient(mongo_uri)
db = client[os.getenv("MONGO_DB", "companydb")]
employees = db["employees"]
employees.create_index("employeeId", unique=True)


def clean_employee(doc):
    if not doc:
        return None
    doc = dict(doc)
    doc.pop("_id", None)
    return doc


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"})


@app.route("/api/employees", methods=["GET"])
def list_employees():
    data = [clean_employee(doc) for doc in employees.find({})]
    return jsonify(data)


@app.route("/api/employees", methods=["POST"])
def create_employee():
    payload = request.get_json(silent=True) or {}
    employee_id = payload.get("employeeId")
    if not employee_id:
        return jsonify({"error": "employeeId is required"}), 400
    payload["employeeId"] = employee_id
    try:
        employees.insert_one(payload)
    except DuplicateKeyError:
        return jsonify({"error": "employeeId already exists"}), 409
    saved = employees.find_one({"employeeId": employee_id})
    return jsonify(clean_employee(saved)), 201


@app.route("/api/employees/<employee_id>", methods=["PUT"])
def update_employee(employee_id):
    payload = request.get_json(silent=True) or {}
    payload.pop("employeeId", None)
    updated = employees.find_one_and_update(
        {"employeeId": employee_id},
        {"$set": payload},
        return_document=ReturnDocument.AFTER,
    )
    if not updated:
        return jsonify({"error": "employee not found"}), 404
    return jsonify(clean_employee(updated))


@app.route("/api/employees/<employee_id>", methods=["DELETE"])
def delete_employee(employee_id):
    result = employees.delete_one({"employeeId": employee_id})
    if result.deleted_count == 0:
        return jsonify({"error": "employee not found"}), 404
    return jsonify({"message": "deleted"})


if __name__ == "__main__":
    port = int(os.getenv("PORT", "5000"))
    app.run(debug=True, port=port)
