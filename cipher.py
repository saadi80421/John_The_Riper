
def caesar_encrypt(text, key):
    """Shift uppercase and lowercase characters while passing others through."""
    encrypted_text = ""

    for char in text:
        # Keep uppercase and lowercase letters in their own alphabet ranges.
        if char.isupper():
            encrypted_text += chr((ord(char) - 65 + key) % 26 + 65)
        elif char.islower():
            encrypted_text += chr((ord(char) - 97 + key) % 26 + 97)
        else:
            encrypted_text += char

    return encrypted_text


def caesar_decrypt(text, key):
    """Decrypt by applying the same Caesar shift in the opposite direction."""
    return caesar_encrypt(text, -key)
