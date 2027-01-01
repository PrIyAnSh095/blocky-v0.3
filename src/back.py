from flask import Flask, jsonify, request

app = Flask(__name__)

@app.route('/api/login', methods=['POST'])
def login():
    # Receive MetaMask address from frontend
    data = request.json
    metamask_address = data.get('address')

    # Here you can verify the MetaMask address and perform your authentication logic

    # For simplicity, we'll just echo back the address
    print(metamask_address)
    return jsonify({'address': metamask_address})

if __name__ == '__main__':
    app.run(debug=True)
