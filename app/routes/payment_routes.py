from flask import Blueprint, request, jsonify
import stripe

payment_bp = Blueprint("payment", __name__)

stripe.api_key = "sk_test_..."  # Stripe TEST secret key

@payment_bp.route("/create-payment-intent", methods=["POST"])
def create_payment():
    data = request.get_json()
    try:
        intent = stripe.PaymentIntent.create(
            amount=int(data["amount"] * 100),
            currency="usd"
        )
        return jsonify({"client_secret": intent.client_secret})
    except Exception as e:
        return jsonify({"error": str(e)}), 400
