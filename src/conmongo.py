import os
from time import sleep
from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS
import requests

load_dotenv()

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes in the app

def send_to_nftport(ipfs_hash):
    url = "https://api.nftport.xyz/v0/metadata"

    payload = {
        "name": "My Art",
        "description": "This is my custom art piece",
        "file_url": f"https://ipfs.io/ipfs/{ipfs_hash}"
    }
    headers = {
        "accept": "application/json",
        "content-type": "application/json",
        "Authorization": os.getenv("NFTPORT_API_KEY", "")
    }

    response = requests.post(url, json=payload, headers=headers)
    return response

@app.route('/')
def index():
    return 'Welcome to the Flask App'

@app.route('/receive-ipfs-hash', methods=['POST', 'OPTIONS'])
def receive_ipfs_hash():
    if request.method == 'OPTIONS':
        # Handle preflight request
        response2 = jsonify({'message': 'Preflight request successful'})
        response2.headers['Access-Control-Allow-Methods'] = 'POST'
        response2.headers['Access-Control-Allow-Headers'] = 'Content-Type'
        return response2

    try:
        data = request.get_json()
        ipfs_hash = data.get('ipfsHash')
        print(f'Received IPFS Hash: {ipfs_hash}')
        f1=open("ipfs.txt","a")
        ih=ipfs_hash+","
        f1.write(ih)
        f1.close()
        sleep(6)

        # Send data to NFTPort
        response2 = send_to_nftport(ipfs_hash)
        print(response2.text)
        url = "https://api.nftport.xyz/v0/mints/easy/urls"
        payload = {
            "chain": "polygon",
            "name": "Sample NFT",
            "description": "Build with NFTPort!",
            "file_url": f"https://ipfs.io/ipfs/{ipfs_hash}",
            "mint_to_address": "0x62232b07292E8931dBF38730B0965ddd71af1248"
        }
        headers = {
            "accept": "application/json",
            "content-type": "application/json",
            "Authorization": os.getenv("NFTPORT_API_KEY", "")
        }
        response = requests.post(url, json=payload, headers=headers)
        print(response.text)

        # Check if response status code is successful
        if response.status_code == 200:
            # Extract transaction_hash from response JSON
            response_data = response.json()
            transaction_hash = response_data.get('transaction_hash')
            print("Transaction Hash:", transaction_hash)
            f=open("hash.txt","w")
            f.write(transaction_hash)
            f.close()
            # Now you can use transaction_hash as desired, for example, store it in a variable

            return jsonify({'message': 'IPFS Hash received and posted to NFTPort successfully', 'transaction_hash': transaction_hash}), 200
        else:
            return jsonify({'error': f'Failed to post to NFTPort. Response: {response.text}'}), 500

    except Exception as e:
        print(f'Error: {str(e)}')
        return jsonify({'error': 'Failed to receive IPFS Hash'}), 500

if __name__ == '__main__':
    app.run(debug=True)
