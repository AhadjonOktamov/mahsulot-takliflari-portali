 def merge_duplicate_ideas(target_idea: dict, source_idea: dict) -> dict:
    """
    B02 biznes qoidasi: Ikki takroriy taklifni birlashtiradi.
    - Taklifni o'ziga birlashtirish rad etiladi.
    - Ikkalasiga ham ovoz bergan foydalanuvchi ovozi faqat 1 marta sanaladi.
    """
    if target_idea["id"] == source_idea["id"]:
        raise ValueError("Rad etildi (B02): Taklifni o'ziga birlashtirib bo'lmaydi.")

    unique_voters = sorted(list(set(target_idea["voters"] + source_idea["voters"])))
    target_idea["voters"] = unique_voters
    target_idea.setdefault("merged_from", []).append(source_idea["id"])
    return target_idea


def release_idea(idea: dict, new_status: str, release_tag: str) -> dict:
    """
    B03 biznes qoidasi: 'Chiqarilgan' holatiga o'tgan taklif reliz versiyasiga bog'lanishi shart.
    """
    if new_status == "Chiqarilgan" and not release_tag.strip():
        raise ValueError("Rad etildi (B03): Chiqarilgan funksiya uchun reliz versiyasi kiritilishi shart.")

    idea["status"] = new_status
    idea["release"] = release_tag.strip() if new_status == "Chiqarilgan" else None
    return idea