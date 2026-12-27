"""These games are played on computers: words about fingers and phones become words about a mouse and a screen."""
W = [('This device', 'This computer'), ('this device', 'this computer'), ('another device', 'another computer'), ('this same page', 'this same game'), ('Keep this page open', 'Keep the game open'), ('keep the page open', 'keep the game open'), ('keep this page open', 'keep the game open'), ('in the browser of whoever makes it, so that person should be on a computer and', 'on the computer of whoever makes it, so that person should')]
import re
def words(s, more=()):
    for a, b in [*more, *W]: s = s.replace(a, b)
    s = re.sub(r'(?<![\w])Tap(?= (?:[a-z$1-9]|Watch|AI commander))', 'Click', s); return re.sub(r'(?<=[a-z,] )tap(?= (?:the|a|an|to|it|again|your|any|Take|AI|here|one|on|battle|another)\b)', 'click', s)
