from app import create_app, db
from flask_migrate import Migrate

app = create_app()
migrate = Migrate(app, db)

from app.routes.payment_routes import payment_bp
app.register_blueprint(payment_bp, url_prefix='/payment')

if __name__ == '__main__':
    app.run(debug=True)
