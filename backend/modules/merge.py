import sqlite3

def merge_ideas(conn: sqlite3.Connection, target_id: int, source_id: int) -> dict:
    if target_id == source_id:
        raise ValueError("Taklifni o'ziga birlashtirib bo'lmaydi.")

    cursor = conn.cursor()

    # Ikkala taklifga ovoz bergan foydalanuvchi ovozi 1 marta sanaladi (INSERT OR IGNORE)
    cursor.execute("""
        INSERT OR IGNORE INTO votes (idea_id, user_id)
        SELECT ?, user_id FROM votes WHERE idea_id = ?
    """, (target_id, source_id))

    cursor.execute("DELETE FROM votes WHERE idea_id = ?", (source_id,))
    cursor.execute("""
        UPDATE ideas
        SET status = 'Birlashtirilgan', merged_into_id = ?
        WHERE id = ?
    """, (target_id, source_id))

    cursor.execute("SELECT COUNT(*) FROM votes WHERE idea_id = ?", (target_id,))
    unique_votes = cursor.fetchone()[0]

    conn.commit()
    return {
        "target_id": target_id,
        "merged_source_id": source_id,
        "unique_votes": unique_votes
    }