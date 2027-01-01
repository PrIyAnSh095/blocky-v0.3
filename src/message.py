import json
import os
from datetime import datetime, timezone
from time import sleep

from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS
import requests

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(BASE_DIR)
load_dotenv(os.path.join(PROJECT_ROOT, ".env"))

app = Flask(__name__)
CORS(app)

ADDRESS_FILE = os.path.join(BASE_DIR, "metamask_address.txt")
DOCUMENTS_FILE = os.path.join(BASE_DIR, "documents.json")


def read_metamask_address():
    if not os.path.exists(ADDRESS_FILE):
        return ""
    with open(ADDRESS_FILE, "r", encoding="utf-8") as f:
        return f.readline().strip()


def write_metamask_address(address):
    with open(ADDRESS_FILE, "w", encoding="utf-8") as f:
        f.write(address or "")


def load_documents():
    if not os.path.exists(DOCUMENTS_FILE):
        return []
    try:
        with open(DOCUMENTS_FILE, "r", encoding="utf-8") as f:
            data = json.load(f)
            return data if isinstance(data, list) else []
    except (json.JSONDecodeError, OSError):
        return []


def save_documents(docs):
    with open(DOCUMENTS_FILE, "w", encoding="utf-8") as f:
        json.dump(docs, f, indent=2)


@app.route("/")
def index():
    return "Welcome to the Blocky Flask API"


@app.route("/api/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}
    metamask_address = (data.get("address") or "").strip()
    if not metamask_address:
        return jsonify({"error": "MetaMask address is required"}), 400

    write_metamask_address(metamask_address)
    return jsonify({"address": metamask_address})


@app.route("/api/documents", methods=["GET"])
def get_documents():
    return jsonify({"documents": load_documents()})


def send_to_nftport(ipfs_hash, api_key):
    url = "https://api.nftport.xyz/v0/metadata"
    payload = {
        "name": "My Art",
        "description": "This is my custom art piece",
        "file_url": f"https://ipfs.io/ipfs/{ipfs_hash}",
    }
    headers = {
        "accept": "application/json",
        "content-type": "application/json",
        "Authorization": api_key,
    }
    return requests.post(url, json=payload, headers=headers, timeout=30)


@app.route("/receive-ipfs-hash", methods=["POST", "OPTIONS"])
def receive_ipfs_hash():
    if request.method == "OPTIONS":
        response = jsonify({"message": "Preflight request successful"})
        response.headers["Access-Control-Allow-Methods"] = "POST, OPTIONS"
        response.headers["Access-Control-Allow-Headers"] = "Content-Type"
        return response

    data = request.get_json(silent=True) or {}
    ipfs_hash = (data.get("ipfsHash") or "").strip()
    if not ipfs_hash:
        return jsonify({"error": "ipfsHash is required"}), 400

    ipfs_url = f"https://ipfs.io/ipfs/{ipfs_hash}"
    mask_address = (data.get("address") or read_metamask_address()).strip()
    nftport_key = os.getenv("NFTPORT_API_KEY", "").strip()
    contract_address = os.getenv(
        "POLYGON_CONTRACT_ADDRESS",
        "0x77d5a6db0081272fab500c049af6ee179bd6a992",
    ).strip()

    doc_entry = {
        "ipfs_hash": ipfs_hash,
        "ipfs_url": ipfs_url,
        "mint_to_address": mask_address or None,
        "transaction_hash": None,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }

    if not nftport_key:
        docs = load_documents()
        docs.append(doc_entry)
        save_documents(docs)
        return (
            jsonify(
                {
                    "message": "IPFS Hash saved, but NFTPORT_API_KEY is not configured in .env",
                    "document": doc_entry,
                }
            ),
            200,
        )

    if not mask_address:
        return jsonify({"error": "No MetaMask address found. Please sign in first."}), 400

    try:
        sleep(2)
        meta_response = send_to_nftport(ipfs_hash, nftport_key)
        meta_data = meta_response.json()
        meta_uri = meta_data.get("metadata_uri")
        if not meta_uri:
            return (
                jsonify({"error": f"NFTPort metadata failed: {meta_response.text}"}),
                502,
            )

        mint_url = "https://api.nftport.xyz/v0/mints/customizable"
        mint_payload = {
            "chain": "polygon",
            "contract_address": contract_address,
            "metadata_uri": meta_uri,
            "mint_to_address": mask_address,
        }
        headers = {
            "accept": "application/json",
            "content-type": "application/json",
            "Authorization": nftport_key,
        }
        mint_response = requests.post(
            mint_url, json=mint_payload, headers=headers, timeout=30
        )

        if mint_response.status_code == 200:
            mint_data = mint_response.json()
            transaction_hash = mint_data.get("transaction_hash")
            doc_entry["transaction_hash"] = transaction_hash
            docs = load_documents()
            docs.append(doc_entry)
            save_documents(docs)
            return (
                jsonify(
                    {
                        "message": "IPFS Hash received and minted on Polygon successfully",
                        "transaction_hash": transaction_hash,
                        "document": doc_entry,
                    }
                ),
                200,
            )

        return (
            jsonify({"error": f"Failed to post to NFTPort: {mint_response.text}"}),
            502,
        )
    except Exception as exc:
        return jsonify({"error": f"Failed to process IPFS Hash: {exc}"}), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)
