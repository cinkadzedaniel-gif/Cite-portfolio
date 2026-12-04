import time
from pynput.mouse import Controller, Button
from pynput import keyboard

mouse = Controller()
clicking = False
running = True

def click_loop():
    while running:
        if clicking:
            mouse.click(Button.left, 1)
            # Мінімальна пауза для розвантаження процесора
            time.sleep(0.001)
        else:
            time.sleep(0.05)

def on_press(key):
    global clicking, running
    try:
        # Перевіряємо натискання літери 'f'
        if hasattr(key, 'char') and key.char == 'f':
            clicking = not clicking
            print("Клікер УВІМКНЕНО" if clicking else "Клікер НА ПАУЗІ")
        elif key == keyboard.Key.esc:
            print("Вихід з програми...")
            running = False
            return False  # Зупиняє слухача
    except AttributeError:
        pass

# Запуск слухача клавіатури
listener = keyboard.Listener(on_press=on_press)
listener.start()

print("Автоклікер для macOS запущено.")
print("Натисніть 'f' - Старт / Пауза")
print("Натисніть 'ESC' - Вихід")

# Запуск циклу кліків
click_loop()

listener.join()