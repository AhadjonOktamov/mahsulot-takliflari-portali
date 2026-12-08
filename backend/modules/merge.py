def merge_duplicate_ideas(target_idea, source_idea):
    if target_idea['id'] == source_idea['id']:
        raise ValueError('Rad etildi (B02): Taklifni oziga birlashtirib bolmaydi.')
    target_idea['voters'] = sorted(list(set(target_idea['voters'] + source_idea['voters'])))
    target_idea.setdefault('merged_from', []).append(source_idea['id'])
    return target_idea

def release_idea(idea, new_status, release_tag):
    if new_status == 'Chiqarilgan' and not release_tag.strip():
        raise ValueError('Rad etildi (B03): Chiqarilgan funksiya uchun reliz versiyasi kiritilishi shart.')
    idea['status'] = new_status
    idea['release'] = release_tag.strip() if new_status == 'Chiqarilgan' else None
    return idea
