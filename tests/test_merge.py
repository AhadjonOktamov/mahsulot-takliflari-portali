import os, sys, unittest
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from backend.modules.merge import merge_duplicate_ideas, release_idea

class TestP23BusinessRules(unittest.TestCase):
    def test_01_qabul_holati_birlashtirish_va_reliz(self):
        t1 = {'id': 1, 'title': 'Qorong\x27i rejim', 'voters': ['Alisher', 'Madina', 'Sardor']}
        t2 = {'id': 2, 'title': 'Dark Mode', 'voters': ['Madina', 'Dilshod']}
        merged = merge_duplicate_ideas(t1, t2)
        self.assertEqual(len(merged['voters']), 4)
        released = release_idea(merged, 'Chiqarilgan', 'v1.2.0')
        self.assertEqual(released['release'], 'v1.2.0')
        print('\n[QABUL TESTI OK] 5 ta ovozdan', len(merged['voters']), 'ta noyob ovoz saqlandi:', merged['voters'])

    def test_02_rad_etish_holati_oziga_birlashtirish_va_relizsiz(self):
        t1 = {'id': 1, 'title': 'Qorong\x27i rejim', 'voters': ['Alisher']}
        with self.assertRaises(ValueError):
            merge_duplicate_ideas(t1, t1)
        with self.assertRaises(ValueError):
            release_idea(t1, 'Chiqarilgan', '')
        print('[RAD ETISH TESTI OK] Oziga birlashtirish va relizsiz holat muvaffaqiyatli rad etildi.')

if __name__ == '__main__':
    unittest.main()
