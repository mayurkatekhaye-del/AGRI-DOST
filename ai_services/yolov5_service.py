from flask import Flask, request, jsonify
app = Flask(__name__)

@app.route('/detect', methods=['POST'])
def detect():
    # Mocked detection response
    return jsonify({
        'detections': [
            {'label': 'animal', 'confidence': 0.93, 'bbox': [10,20,100,150]}
        ]
    })

if __name__ == '__main__':
    app.run(port=5001)
