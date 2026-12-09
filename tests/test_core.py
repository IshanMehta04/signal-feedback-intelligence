import unittest
from signal_core import analyze, classify, rice, validate

class SignalTests(unittest.TestCase):
    def test_theme_sentiment(self):
        self.assertEqual(classify("The dashboard report export failed"), {"theme":"Reporting","sentiment":"Negative"})
    def test_unknown(self):
        self.assertEqual(classify("Thank you"), {"theme":"Other","sentiment":"Neutral"})
    def test_validate(self):
        for data in (None, [], [1], [{"text":""}], [{"text":"a","source":3}]):
            with self.subTest(data=data):
                with self.assertRaises(ValueError): validate(data)
    def test_rice(self):
        self.assertEqual(rice(20, 2, .5, 4), 5)
        with self.assertRaises(ValueError): rice(1,1,1,0)
    def test_aggregate(self):
        a=analyze([{"text":"Report export failed","source":"Support"},{"text":"Dashboard report is helpful"}])
        self.assertEqual(a["themes"][0]["reach"],2)
        self.assertEqual(a["themes"][0]["negative"],1)
        self.assertEqual(len(a["feedback"]),2)
    def test_mode_invalid(self):
        with self.assertRaises(ValueError): analyze([{"text":"Hi"}], "unknown")

if __name__ == "__main__":
    unittest.main()
