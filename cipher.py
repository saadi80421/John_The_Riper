
def caesar_encrypt(text, key):
    encrypted_text = ""

    for char in text:

        if char.isupper():
            encrypted_text += chr((ord(char) - 65 + key) % 26 + 65)

        elif char.islower():
            encrypted_text += chr((ord(char) - 97 + key) % 26 + 97)

        else:
            encrypted_text += char

    return encrypted_text


def caesar_decrypt(text, key):
    return caesar_encrypt(text, -key)
