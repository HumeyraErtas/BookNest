from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import Book
from app import db
from functools import wraps

admin_bp = Blueprint("admin", __name__)

def admin_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        user = get_jwt_identity()
        if user["role"] != "admin":
            return jsonify({"message": "Yetkisiz erişim"}), 403
        return fn(*args, **kwargs)
    return wrapper


# 📌 Kitap ekle
@admin_bp.route("/books", methods=["POST"])
@jwt_required()
@admin_required
def add_book():
    data = request.get_json()
    book = Book(
        title=data["title"],
        author=data["author"],
        description=data.get("description"),
        price=data["price"]
    )
    db.session.add(book)
    db.session.commit()
    return jsonify({"message": "Kitap eklendi"}), 201


# 📌 Kitap sil
@admin_bp.route("/books/<int:id>", methods=["DELETE"])
@jwt_required()
@admin_required
def delete_book(id):
    book = Book.query.get_or_404(id)
    db.session.delete(book)
    db.session.commit()
    return jsonify({"message": "Kitap silindi"})


# 📌 Kitap güncelle
@admin_bp.route("/books/<int:id>", methods=["PUT"])
@jwt_required()
@admin_required
def update_book(id):
    book = Book.query.get_or_404(id)
    data = request.get_json()

    book.title = data.get("title", book.title)
    book.author = data.get("author", book.author)
    book.description = data.get("description", book.description)
    book.price = data.get("price", book.price)

    db.session.commit()
    return jsonify({"message": "Kitap güncellendi"})
