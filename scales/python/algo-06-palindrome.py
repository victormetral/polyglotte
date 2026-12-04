word = "Kayak"
lower = word.lower()
reversed_word = lower[::-1]
is_palindrome = lower == reversed_word
print(f"{word} → {is_palindrome}")
