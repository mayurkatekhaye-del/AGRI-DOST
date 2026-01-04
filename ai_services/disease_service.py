from flask import Flask, request, jsonify
app = Flask(__name__)

@app.route('/analyze', methods=['POST'])
def analyze():
    # Mocked disease detection
    return jsonify({ 'disease': 'leaf_spot', 'confidence': 0.88 })

if __name__ == '__main__':
    app.run(port=5002)
