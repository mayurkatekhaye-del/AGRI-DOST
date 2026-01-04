from flask import Flask, request, jsonify
app = Flask(__name__)

@app.route('/decide', methods=['POST'])
def decide():
    data = request.json or {}
    # Simple rule-based mock
    soil_moisture = data.get('soil_moisture', 50)
    action = 'water' if soil_moisture < 40 else 'hold'
    return jsonify({'action': action, 'score': 0.7})

if __name__ == '__main__':
    app.run(port=5003)
