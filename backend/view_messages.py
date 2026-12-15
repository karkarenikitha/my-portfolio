import sqlite3

conn = sqlite3.connect("contacts.db")
cursor = conn.cursor()

cursor.execute("SELECT * FROM contacts")

messages = cursor.fetchall()

for message in messages:
    print(message)

conn.close()