# import flask
from flask import Flask, jsonify, request;
import mysql.connector
from flask_cors import CORS

# db config
db_config = {
    'host':'localhost',
    'user':'root',
    'password':'5202025',
    'database':'quotes_db'
}


# Initialize the app
app = Flask (__name__)
CORS(app)
# write the routes
@app.route('/api/quote')
def get_quote():
    try:
        # Connect to the database
        conn = mysql.connector.connect(**db_config)
        cursor = conn.cursor(dictionary=True)

        # Query one random quote
        cursor.execute("SELECT text, author FROM quotes ORDER BY RAND() LIMIT 1 ")
        result = cursor.fetchone() #fetches one row

        if result:
            # return the quote
            quote = {
                "text": result['text'],
                "author": result['author'] if result['author'] else None
            }
        else:
            # No quote in DB
            quote = {
                "text":"No quotes available",
                "author": None
            }
        
        cursor.close()
        conn.close()

        return jsonify(quote)
    except mysql.connector.Error as e:
        # Handle connection errors gracefully
        quote = {
            "text":"No quotes available",
            "author":None
        }
        return jsonify(quote)
    
@app.route('/api/quotes', methods = ["POST"])
def add_quote():
    try:
        # Read json data from request
        data = request.get_json()
        # Extract and clean inputs
        quote_text = data.get("quote","").strip()
        author = data.get("author", "").strip() or None # author is optional
        # Validate: Quote cannot be empty
        if not quote_text:
            return jsonify({"message":"Failed to add that quote"}), 400
        # Connect to MySQL
        conn = mysql.connector.connect(
            host = "localhost",
            user = "root",
            password = "5202025",
            database = "quotes_db"
        )
        cursor = conn.cursor()
        # Parameterized query (prevents SQL injection)
        cursor.execute(
            "INSERT INTO quotes (text, author) VALUES (%s, %s)",
            (quote_text, author)
        )
        conn.commit()

        cursor.close()
        conn.close()
        # Return success
        return jsonify({"message":"Quote added successfully!"}), 201

    except Exception as e:
        print(e)
        return jsonify({"message":"Failed to add that quote"}), 500

# run
if __name__ == "__main__":
    app.run()
