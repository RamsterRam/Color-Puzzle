import random
import copy
import pygame
import math

def create_board(num):
    """
    Function that creates a randomly generated board game with colored tiles, and guarentees a path of success

    Param num: the number of rows in the game

    returns a list of lists filled with strings of colors
    """
    board = [['0','0','0','0','0','0','0','0','0','0']]

    num2 = num
    while num2 > 0:
        num2 -= 1
        board.append(['_','_','_','_','_','_','_','_','_','_'])
    board.append(['0','0','0','0','0','0','0','0','0','0'])



    tiles = {1:"R",2:"S",3:"G",4:"O",5:"B",6:"P",7:"Y"}


    current_x = random.randint(0,9)
    current_y = 1
    last_x = current_x
    last_y = num + 1

    sim_scent = 'lemon'
    slide = False

    while current_y != num + 1:


        if not slide:
            tile = tiles[random.randint(2,6)]
            board[current_y][current_x] = tile
        else:
            slide = False
            tile = tiles[random.randint(1,6)]
            board[current_y][current_x] = tile
            if tile == "R":
                current_y = last_y
                current_x = last_x
                last_y = laster_y
                last_x = laster_x

        if sim_scent == 'orange' and tile == "B":
            continue
        elif tile == "O":
            sim_scent = "orange"
        elif tile == "P":
            sim_scent = "lemon"


        if board[current_y][current_x] == "P":
            slide = True
            laster_x = last_x
            laster_y = last_y
            if last_x == current_x - 1 and current_x != 9:
                last_x = current_x
                last_y = current_y
                current_x += 1
                continue
            elif last_x == current_x + 1 and current_x != 0:
                last_x = current_x
                last_y = current_y
                current_x -= 1
                continue
            elif last_y == current_y - 1:
                last_x = current_x
                last_y = current_y
                current_y += 1
                continue






        while True:
            move = random.randint(1,7)

            if move <= 2 and current_x != 0 and current_x - 1 != last_x:
                last_x = current_x
                last_y = current_y
                current_x -= 1
                break

            elif move <= 2:
                continue


            elif move <= 4 and current_x != 9 and current_x + 1 != last_x:
                last_x = current_x
                last_y = current_y
                current_x += 1
                break

            elif move <= 4:
                continue
            
            
            elif move <= 7:
                last_x = current_x
                last_y = current_y
                current_y += 1
                break

    answer = copy.deepcopy(board)
    

    check = False
    while not check:
        check = True
        for y in range(len(board)):
            for x in range(len(board[y])):
                if board[y][x] == "B":
                    if x == 9:
                        if board[y][x-1] == "_":
                            check = False
                            board[y][x-1] = tiles[random.randint(1,6)]
                        if board[y+1][x] == "_":
                            check = False
                            board[y+1][x] = tiles[random.randint(1,6)]
                        if board[y-1][x] == "_":
                            check = False
                            board[y-1][x] = tiles[random.randint(1,6)]
                    elif x == 0:
                        if board[y][x+1] == "_":
                            check = False
                            board[y][x+1] = tiles[random.randint(1,6)]
                        if board[y+1][x] == "_":
                            check = False
                            board[y+1][x] = tiles[random.randint(1,6)]
                        if board[y-1][x] == "_":
                            check = False
                            board[y-1][x] = tiles[random.randint(1,6)]
                    else:
                        if board[y][x-1] == "_":
                            check = False
                            board[y][x-1] = tiles[random.randint(1,6)]
                        if board[y][x+1] == "_":
                            check = False
                            board[y][x+1] = tiles[random.randint(1,6)]
                        if board[y+1][x] == "_":
                            check = False
                            board[y+1][x] = tiles[random.randint(1,6)]
                        if board[y-1][x] == "_":
                            check = False
                            board[y-1][x] = tiles[random.randint(1,6)]

    for y in range(len(board)):
        for x in range(len(board[y])):
            if board[y][x] == "_":
                new_color = tiles[random.randint(1,7)]
                if new_color == "B":
                    try:
                        if board[y][x-1] == "b" or board[y][x-1] == 'Y':
                            new_color = 'b'
                    except:
                        None
                    try:
                        if board[y][x+1] == "b" or board[y][x+1] == "Y":
                            new_color = 'b'
                    except:
                        None
                    if board[y+1][x] == "b" or board[y+1][x] == "Y":
                        new_color = 'b'
                    elif board[y-1][x] == "b" or board[y-1][x] == "Y":
                        new_color = 'b'

                elif new_color == "Y":
                    try:
                        if board[y][x-1] == "B":
                            board[y][x-1] = "b"
                    except:
                        None

                    try:
                        if board[y][x+1] == "B":
                            board[y][x+1] = 'b'
                    except:
                        None

                    if board[y+1][x] == "B":
                        board[y+1][x] = 'b'
                    elif board[y-1][x] == "B":
                        board[y-1][x] = 'b'

                board[y][x] = new_color

    check = True
    while check:
        check = False
        for y in range(len(board)):
            for x in range(len(board[y])):
                if board[y][x] == "B":
                    try:
                        if board[y][x-1] == "b":
                            board[y][x] = 'b'
                            check = True
                    except:
                        None
                    try:
                        if board[y][x+1] == "b":
                            board[y][x] = 'b'
                            check = True
                    except:
                        None
                    if board[y+1][x] == "b":
                        board[y][x] = 'b'
                        check = True
                    elif board[y-1][x] == "b":
                        board[y][x] = 'b'
                        check = True

    return (board, answer)

def cord(x, y):
    """
    This function returns rounded coords

    Param x: X value of cords to be rounded to top left corner
    Param y: Y value of cords to be rounded to top left corner

    Returns a tuple of coords rounded to the top left corner
    """
    x = math.floor((x-10) / 79) * 79 + 10
    y = math.floor((y-521) / 79) * 79 + 521
    return x, y 

player = pygame.Rect(0,0,1,1)

def tile(x, y):
    """
    This function returns the color of the tile at the given coords

    Param x: X value of the coords, rounded to nearest 79 + 10
    Param y: Y value of the coords, rounded to nearest 79 + 10

    returns color of tile
    """


    x1 = int(abs((x - 10) / 79))
    y1 = (num + 1 - round(abs((y - 521) / 79)))
    try:
        eh = board[num + 1 - y1][x1]
    except:
        eh = '0'
    return eh
    
def green_game():
    """
    Plays a minigame when player lands on Green

    Returns bool if player won minigame or not
    """


    start = pygame.time.get_ticks()
    now = start

    drops = [115,160,205,250,295,340,385,430,475,520,565,610,655]
    active = []
    player2 = pygame.Rect(385, 375, 30, 30)
    pew = 0
    left = 0
    right = 0
    running = True
    past_choice = 115

    while running:


        pygame.draw.rect(screen, BLACK, (100, 100, 600, 400))


        pygame.draw.rect(screen, BLUE, player2)
        
        if active:
            pew += 1
            for item in active[:]:
                if pew == 8:
                    item.y += 1
                pygame.draw.rect(screen, RED, item)

                if item.y >= 440:
                    active.remove(item)

                if item.colliderect(player2):
                    active = []
                    screen.fill((0,0,0))
                    return False
            if pew == 8:
                pew = 1
        
        pygame.draw.rect(screen, GREEN, (110, 110, 580, 60))
        pygame.draw.rect(screen, GREEN, (110, 430, 580, 60))  

        pygame.display.flip()




        keys = pygame.key.get_pressed()

        if keys[pygame.K_LEFT]:
            left += 1
            if left == 10:
                left = 0
                if player2.x > 110:
                    player2.x -= 1

        if keys[pygame.K_RIGHT]:
            right += 1
            if right == 10:
                right = 0
                if player2.x < 660:
                    player2.x += 1




        if pygame.time.get_ticks() - now >= 250:
            now = pygame.time.get_ticks()
            choice = random.choice(drops)
            while choice == past_choice:
                choice = random.choice(drops)
            past_choice = choice
            bullet = pygame.Rect(choice, 115, 30, 50)
            active.append(bullet)

        if pygame.time.get_ticks() - start >= 10000:
            active = []
            screen.fill((0,0,0))
            return True

        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False

def death_screen(color):
    """
    makes a death screen with continue and quit when player dies

    Param color: color for the "you died" message that gives a hint on the rules
    """

    running = True


    fade = pygame.Surface((800, 600))
    fade.fill((0,0,0))

    death_font = pygame.font.SysFont('chiller', 130)
    death_text = death_font.render("YOU DIED", True, color)
    death = death_text.get_rect()
    death.center = (400, 200)

    button_font = pygame.font.Font(None, 30)

    button1_text = button_font.render("Continue", True, (200, 200, 200))
    button1 = button1_text.get_rect()
    button1.center = (400, 400)

    button2_text = button_font.render("Quit", True, (200, 200, 200))
    button2 = button2_text.get_rect()
    button2.center = (400, 450)

    button1_outline = pygame.Surface((100, 50), pygame.SRCALPHA)
    button2_outline = pygame.Surface((100, 50), pygame.SRCALPHA)
    pygame.draw.rect(button1_outline, (128, 128, 128), (0, 0, 93, 22), 2)
    pygame.draw.rect(button2_outline, (128, 128, 128), (0, 0, 48, 22), 2)


    b1_or = button1_outline.get_rect()
    b2_or = button2_outline.get_rect()
    b1_or.center = button1.center
    b2_or.center = button2.center


    for alpha in range(0, 256):
        draw()

        fade.set_alpha(alpha)
        screen.blit(fade, (0, 0))

        death_text.set_alpha(alpha)
        screen.blit(death_text, death)

        pygame.display.flip()
        pygame.time.delay(4)


    pygame.time.delay(1000)

    for count in range(100):
        draw()
        screen.blit(fade, (0,0))
        screen.blit(death_text, death)

        progress = count / 99

        button1.centerx = int((400 + button1.width) * progress - button1.width)
        button2.centerx = int((400 + button2.width) * progress - button2.width)

        screen.blit(button1_text, button1)
        screen.blit(button2_text, button2)


        b1_or.center = button1.center
        b2_or.center = button2.center

        b1_or.center = (b1_or[0] + 54, b1_or[1] + 37)
        b2_or.center = (b2_or[0] + 77, b2_or[1] + 37)
        
        screen.blit(button1_outline, b1_or)
        screen.blit(button2_outline, b2_or)
        pygame.display.flip()
        # pygame.time.delay(5)

    pygame.event.clear()

    while running:

        mouse_pos = pygame.mouse.get_pos()

        if button1.collidepoint(mouse_pos) or button2.collidepoint(mouse_pos):
            pygame.mouse.set_cursor(pygame.SYSTEM_CURSOR_HAND)
        else:
            pygame.mouse.set_cursor(pygame.SYSTEM_CURSOR_ARROW)

        
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                pygame.quit()
                quit()

            if event.type == pygame.MOUSEBUTTONDOWN:
                if button1.collidepoint(event.pos):
                    running = False
                elif button2.collidepoint(event.pos):
                    pygame.quit()
                    quit()
            elif event.type == pygame.KEYDOWN:
                if event.key == pygame.K_RETURN:
                    running = False

    pygame.mouse.set_cursor(pygame.SYSTEM_CURSOR_ARROW)
        
def draw():
    """
    Draws the whole board with colored tiles and start and stop bars
    """
    screen.fill((0, 0, 0))

    pygame.draw.rect(screen, WHITE, (10, 442 - 79 * num + offset, 780, 69))
    pygame.draw.rect(screen, WHITE, (10, 521 + offset, 780, 69))

    for y in range(len(board)):
        for x in range(len(board[y])):
            color = board[y][x]
            square = copy.copy(colored_board[len(colored_board) - 1 - y][x])
            square.y += offset
            if color == 'R':
                color = RED
            elif color == 'S':
                color = PINK
            elif color == 'G':
                color = GREEN
            elif color == 'g':
                color = GRAY
            elif color == 'P':
                color = PURPLE
            elif color == 'O':
                color = ORANGE
            elif color.upper() == 'B':
                color = BLUE
            elif color == 'Y':
                color = YELLOW
            elif color == '0':
                continue
            elif color == 'D':
                color = BLACK
            pygame.draw.rect(screen, color, square)

    player_copy = copy.copy(player)
    player_copy.y += offset
    pygame.draw.rect(screen, (0, 0, 0), player_copy)

num = ''
while not num.isdigit():
    num = input("\nEnter an intager for board length? ")
num = int(num)
board, answer = create_board(num)

WHITE = (255, 255, 255)
RED    = (255, 0, 0)
PINK   = (255, 105, 180)
YELLOW = (255, 255, 0)
BLUE   = (0, 100, 255)
PURPLE = (160, 32, 240)
ORANGE = (255, 165, 0)
GREEN  = (0, 200, 0)
BLACK = (0, 0, 0)
GRAY = (128, 128, 128)

colored_board = []
color_board_temp = []

for y in range(len(board)):
    for x in range(len(board[y])):
        numx = 10 + x * 79
        numy = 442 - 79 * num + y * 79

        color_board_temp.append(pygame.Rect(numx, numy, 69, 69))
    colored_board.append(color_board_temp)
    color_board_temp = []
        


pygame.init()

screen = pygame.display.set_mode((800,600))
running = True

x_values = []
y_values = []

screen.fill((0,0,0))
pygame.draw.rect(screen, WHITE, (10, 442 - 79 * num, 780, 69))
pygame.draw.rect(screen, WHITE, (10, 521, 780, 69))

for n in range (442, 442 - 79 * num, -79):
    for i in range (10, 800, 79):
        square = (i, n, 69, 69)
        color = tile(i, n)
        if color == '0':
            continue
        if color == 'R':
            color = RED
        elif color == 'S':
            color = 'PINK'
        elif color.upper() == 'G':
            color = GREEN
        elif color == 'P':
            color = PURPLE
        elif color == 'O':
            color = ORANGE
        elif color.upper() == 'B':
            color = BLUE
        elif color == 'Y':
            color = YELLOW
        pygame.draw.rect(screen, color, square)


player = pygame.Rect(25, 536, 39, 39)
pygame.draw.rect(screen, (0,0,0), player)
scent = 'lemon'
dead = False
slide = False
pause_check = False
slide_check = False
offset = 0




while running:


    draw()
    pygame.display.flip()

    px, py = cord(player.x, player.y)
    current_tile = tile(px, py)


    if dead:
        dead = False
        offset = 0
        scent = 'lemon'
        death_screen(reason)
        player.x = 25
        player.y = 536

    px, py = cord(player.x, player.y)
    current_tile = tile(px, py)
    
    if slide:
        slide = False
        slide_check = True
        pause_check = True
        pygame.time.wait(250)

        x_nower = player.x
        y_nower = player.y

        if x_now == player.x - 79 and player.x != 25 + 79 * 9 and tile(player.x + 79, player.y) != "R":
            player.x += 79
            slide_check = False
            
        elif x_now == player.x + 79 and player.x != 25 and tile(player.x - 79, player.y) != "R":
            player.x -= 79
            slide_check = False
            
        elif y_now == player.y - 79 and tile(player.x, player.y + 79) != "R":
            player.y += 79
            slide_check = False
            
        elif y_now == player.y + 79 and tile(player.x, player.y - 79) != "R":
            player.y -= 79
            slide_check = False

        x_now = x_nower
        y_now = y_nower

        while player.y + offset < 0:
            offset += 60
        while player.y + offset >= 600:
            offset -= 60
        continue


    if current_tile == 'G':
        success = green_game()
        if success:
            x11, y11 = cord(player.x, player.y)
            x111 = int(abs((x11 - 10) / 79))
            y111 = (num + 1 - round(abs((y11 - 521) / 79)))
            board[num + 1 - y111][x111] = 'g'
            continue
        else:
            dead = True
            reason = RED
            continue
    

    for event in pygame.event.get():

        if event.type == pygame.QUIT:
            running = False

        if event.type == pygame.MOUSEWHEEL:
            if num > 5:
                offset += event.y * 20
            if offset < 0:
                offset = 0
            if offset + 590 > (num + 2) * 79 and num > 5:
                offset = (num + 2) * 79 - 590


        if event.type == pygame.KEYDOWN and (not pause_check or slide_check):

            if not pause_check:
                x_now = player.x
                y_now = player.y


            if event.key == pygame.K_UP and player.y != (442 - 79 * num) + 15:
                sd = tile(player.x, player.y - 79)
                if sd != 'R':
                    player.y -= 79
                    slide_check = False

            elif event.key == pygame.K_RIGHT and player.x != 736:
                sd = tile(player.x + 79, player.y)
                if sd != 'R':
                    player.x += 79
                    slide_check = False

            elif event.key == pygame.K_LEFT and player.x != 25:
                sd = tile(player.x - 79, player.y)
                if sd != 'R':
                    player.x -= 79
                    slide_check = False

            elif event.key == pygame.K_DOWN and player.y != 536:
                sd = tile(player.x, player.y + 79)
                if sd != 'R':
                    player.y += 79
                    slide_check = False

            if event.key == pygame.K_PAGEUP:
                offset += 200
            elif event.key == pygame.K_PAGEDOWN:
                offset -= 200
            else:
                while player.y + offset < 0:
                    offset += 60
                while player.y + offset >= 600:
                    offset -= 60

            if offset < 0:
                offset = 0
            if offset + 590 > (num + 2) * 79 and num > 5:
                offset = (num + 2) * 79 - 590



    px, py = cord(player.x, player.y)
    current_tile = tile(px, py)

    pause_check = False
    
    if current_tile == 'P':
        scent = 'lemon'
        slide = True
        continue
    if current_tile == 'O':
        scent = 'orange'
    if current_tile == 'b' or current_tile == 'Y' or (current_tile == 'B' and scent == 'orange'):
        dead = True
        if current_tile == 'B':
            reason = ORANGE
        else:
            reason = YELLOW


    if current_tile == '0' and player.y < 500:
        for count in range(num + 1):
            if num - count > 8:
                continue
            for i in range(10):
                board[count][i] = 'D'
            screen.fill((0, 0, 0))
            
            pygame.draw.rect(screen, WHITE, (10, 442 - 79 * num + offset, 780, 69))
        
            for y in range(len(board)):
                for x in range(len(board[y])):
                    color = board[y][x]
                    square = copy.copy(colored_board[len(colored_board) - 1 - y][x])
                    square.y += offset
                    if color == 'R':
                        color = RED
                    elif color == 'S':
                        color = PINK
                    elif color == 'G':
                        color = GREEN
                    elif color == 'g':
                        color = GRAY
                    elif color == 'P':
                        color = PURPLE
                    elif color == 'O':
                        color = ORANGE
                    elif color.upper() == 'B':
                        color = BLUE
                    elif color == 'Y':
                        color = YELLOW
                    elif color == '0':
                        continue
                    elif color == 'D':
                        color = BLACK
                    pygame.draw.rect(screen, color, square)
        
            player_copy = copy.copy(player)
            player_copy.y += offset
            pygame.draw.rect(screen, (0, 0, 0), player_copy)
            pygame.display.flip()

            pygame.time.delay(333)


        rainbow = [RED, ORANGE, YELLOW, GREEN, BLUE, PURPLE, PINK]

        win_font = pygame.font.SysFont('arial', 100)
        win_text = win_font.render("YOU WIN", True, RED)
        win = win_text.get_rect()
        win.center = (400, 300)


        while True:
            for color in rainbow:

                screen.fill((0,0,0))

                pygame.draw.rect(screen, WHITE, (10, 442 - 79 * num + offset, 780, 69))
                player_copy = copy.copy(player)
                player_copy.y += offset
                pygame.draw.rect(screen, (0, 0, 0), player_copy)

                win_text = win_font.render("YOU WIN", True, color)
                screen.blit(win_text, win)

                pygame.display.flip()

                pygame.time.delay(500)


                for event in pygame.event.get():
                    if event.type == pygame.QUIT:
                        pygame.quit()
                        quit()
        



pygame.quit()