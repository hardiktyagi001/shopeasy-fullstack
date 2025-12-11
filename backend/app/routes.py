from flask import request, jsonify, session
from flask import Blueprint
from app.models import User, Product
from functools import wraps
from app import app, db, bcrypt

def admin_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        user_id = session.get("user_id")
        if not user_id:
            return jsonify({"success": False, "message": "Login required"}), 401
        
        user = User.query.get(user_id)
        if not user or not getattr(user, "is_admin", False):
            return jsonify({"success": False, "message": "Admin access only"}), 403
        
        return f(*args, **kwargs)
    return decorated_function


@app.route("/api/signup", methods=["POST"])
def signup():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"success": False, "message": "Email and password required"}), 400
             
    existing_user = User.query.filter_by(email=email).first()
    if existing_user:
        return jsonify({'error': 'User already exists'}), 400
             
    hashed_pw = bcrypt.generate_password_hash(password).decode("utf-8")
    new_user = User(email=email, password=hashed_pw)

    db.session.add(new_user)
    db.session.commit()

    return jsonify({"success": True, "message": "Account Created", "is_admin": getattr(new_user, "is_admin", False)}), 201

@app.route("/api/login", methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    user = User.query.filter_by(email=email).first()

    if not user or not bcrypt.check_password_hash(user.password, password):
        return jsonify({"success": False, "message": "Invalid credentials"}), 401
    
    session["user_id"] = user.id
    return jsonify({"success": True, "message": "Login successful", "is_admin": getattr(user, "is_admin", False)}), 200

@app.route("/api/logout")
def api_logout():
    session.pop("user_id", None)
    return jsonify({"success": True, "message": "Logged out"})

@app.route("/api/products")
def api_products():
    products = Product.query.all()
    return jsonify([{
        "id": p.id,
        "name": p.name,
        "price": p.price,
        "image": p.image,
        "category": p.category,
        "description": p.description
    } for p in products])

@app.route("/api/product/<int:product_id>")
def api_product_page(product_id):
    product = Product.query.get_or_404(product_id)
    return jsonify({
        "id": product.id,
        "name": product.name,
        "price": product.price,
        "image": product.image,
        "category": product.category,
        "description": product.description
    })

@app.route("/api/category/<category_name>")
def api_category_page(category_name):
    products = Product.query.filter_by(category=category_name).all()
    return jsonify([{
        "id": p.id,
        "name": p.name,
        "price": p.price,
        "image": p.image,
        "category": p.category,
        "description": p.description
    } for p in products])


@app.route("/api/search")
def api_search():
    query = request.args.get("q", "").strip()
    products = Product.query.filter(
        (Product.name.ilike(f"%{query}%")) |
        (Product.category.ilike(f"%{query}%"))
    ).all()
    return jsonify([{
        "id": p.id,
        "name": p.name,
        "price": p.price,
        "image": p.image,
        "category": p.category,
        "description": p.description
    } for p in products])
    

@app.route("/api/add_to_cart", methods=["POST"])
def api_add_to_cart():
    data = request.json
    product_id = int(data.get("product_id", 0))

    print("Product received:", product_id)

    cart = session.get("cart", [])
    cart = list(map(int, cart))

    if product_id not in cart:
        cart.append(product_id)

    session["cart"] = cart
    session.modified = True

    print(" cart after adding:", session.get("cart"))

    product = Product.query.get_or_404(product_id)
    return jsonify({"success": True, "message":f"{product.name} added to cart"})


@app.route("/api/cart")
def api_cart():
    cart = session.get("cart", [])
    cart = list(map(int, cart))

    if cart:
        products = Product.query.filter(Product.id.in_(list(map(int, cart)))).all()
        total = sum(p.price for p in products)
    else:
         products = []
         total = 0

    return jsonify({
        "products": [{
            "id": p.id,
        "name": p.name,
        "price": p.price,
        "image": p.image,
        "category": p.category
        } for p in products],
        "total": total
    })



@app.route("/api/remove_from_cart", methods=["POST"])
def api_remove_from_cart():
    data = request.json
    product_id = int(data.get("product_id", 0))

    cart = session.get("cart", [])
    cart = list(map(int, cart))

    if product_id in cart:
        cart.remove(product_id)
        session["cart"] = cart
        session.modified = True
    return jsonify({"success": True})


@app.route("/api/add_product", methods=["POST"])
def add_product():
    data = request.get_json()
    name = data.get("name")
    price = data.get("price")
    image = data.get("image")
    description = data.get("description")
    category = data.get("category")

    if not all([name, price, image, description, category]):
        return jsonify({"success": False, "message": "All fields required"}), 400
    
    new_product = Product(
        name=name, price=price, image=image,
        description=description, category=category
    )
    db.session.add(new_product)
    db.session.commit()
    return jsonify({"success": True, "message": "Product added successfully!"}), 201


@app.route("/api/update_product/<int:product_id>", methods=["PATCH"])
def update_product(product_id):
    product = Product.query.get_or_404(product_id)
    data = request.get_json()

    product.name = data.get("name",product.name)
    product.price = data.get("price",product.price)
    product.image = data.get("image",product.image)
    product.category = data.get("category",product.category)
    product.description = data.get("description",product.description)

    db.session.commit()
    return jsonify({"success": True, "message" : "Product Update Succesfully!"})


@app.route("/api/add_to_wishlist", methods={"POST"})
def add_to_wishlist():
    data = request.get_json()
    product_id = data.get("product_id")

    if not product_id:
        return jsonify({"success": False, "message": "Product ID requires"}), 400
    
    wishlist = session.get("wishlist", [])

    if product_id not in wishlist:
        wishlist.append(product_id)

    session["wishlist"] = wishlist
    session.modified = True

    return jsonify({"success": True})

@app.route("/api/remove_from_wishlist", methods=["POST"])
def remove_from_wishlist():
    data = request.get_json()
    product_id = data.get("product_id")

    wishlist = session.get("wishlist", [])

    if product_id in wishlist:
        wishlist.remove(product_id)

    session["wishlist"] = wishlist
    session.modified = True

    return jsonify({"success": True})

@app.route("/api/wishlist")
def get_wishlist():
    wishlist = session.get("wishlist", [])

    products = Product.query.filter(Product.id.in_(wishlist)).all()

    return jsonify([{
        "id": p.id,
        "name": p.name,
        "price": p.price,
        "image": p.image,
        "category": p.category
    } for p in products])
    
    