from flask import Blueprint, request, jsonify
from app.models import Book, Favorite, User
from app import db
from flask_jwt_extended import jwt_required, get_jwt_identity

book_bp = Blueprint('books', __name__)

@book_bp.route('/', methods=['GET'])
def get_books():
    books = Book.query.all()
    return jsonify([{'id': b.id, 'title': b.title, 'author': b.author, 'price': b.price} for b in books])

@book_bp.route('/<int:id>', methods=['GET'])
def get_book(id):
    book = Book.query.get_or_404(id)
    return jsonify({'id': book.id, 'title': book.title, 'author': book.author, 'description': book.description, 'price': book.price})

@book_bp.route('/favorites', methods=['POST'])
@jwt_required()
def add_favorite():
    data = request.get_json()
    current_user = get_jwt_identity()
    favorite = Favorite(user_id=current_user['id'], book_id=data['book_id'])
    db.session.add(favorite)
    db.session.commit()
    return jsonify({'message': 'Favoriye eklendi'})

@book_bp.route("/favorites", methods=["GET"])
@jwt_required()
def get_favorites():
    user = get_jwt_identity()

    favorites = Favorite.query.filter_by(user_id=user["id"]).all()

    result = []
    for fav in favorites:
        book = Book.query.get(fav.book_id)
        result.append({
            "id": book.id,
            "title": book.title,
            "author": book.author,
            "price": book.price
        })

    return jsonify(result)
