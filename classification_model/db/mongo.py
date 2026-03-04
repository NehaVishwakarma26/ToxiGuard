from pymongo import MongoClient
from pymongo.errors import DuplicateKeyError
from config import MONGO_URI, DB_NAME, COLLECTION_NAME, UNIQUE_INDEX_FIELDS

# ==============================
# CONNECT TO MONGODB
# ==============================

try:
    client = MongoClient(MONGO_URI)
    db = client[DB_NAME]
    collection = db[COLLECTION_NAME]

    print("✅ Connected to MongoDB Atlas")

except Exception as e:
    print("❌ Failed to connect to MongoDB:", e)
    raise e


# ==============================
# CREATE UNIQUE INDEX (ONLY ONCE)
# ==============================

try:
    collection.create_index(UNIQUE_INDEX_FIELDS, unique=True)
    print("✅ Unique index ensured for duplicate prevention")

except Exception as e:
    print("⚠️ Index creation warning:", e)


# ==============================
# HELPER FUNCTION: SAFE INSERT
# ==============================

def insert_session_data(document):
    """
    Insert document safely.
    Prevents duplicate crash.
    """
    try:
        collection.insert_one(document)
        return True

    except DuplicateKeyError:
        # Duplicate comment for same user → ignore
        print("⚠️ Duplicate video skipped")
        return False

    except Exception as e:
        print("❌ MongoDB Insert Error:", e)
        return False


# ==============================
# HELPER FUNCTION: GET COLLECTION
# ==============================

def get_collection():
    """
    Returns MongoDB collection instance.
    Useful for advanced queries.
    """
    return collection