"""Conversion d'un texte (fichier de parametrage ou source d'essai) des anciens noms aux noms 0.8.0."""
import re, sys
ORDERED = [
    ('ANNONCE_DELAI_PAGE', 'ANNOUNCE_PAGE_DELAY'), ('ANNONCE_DELAI', 'ANNOUNCE_DELAY'), ('ANNONCE_PAGE', 'ANNOUNCE_PAGE'),
    ('PAGE_PREC', 'PAGE_PREV'), ('PAGE_SUIV', 'PAGE_NEXT'), ('BOUTONS', 'BUTTONS'), ('COMPTEUR_VG', 'PAGE_COUNTER_GV'),
    ('TEXTE_VIDE', 'EMPTY_TEXT'), ('TEXTE_OFF', 'TEXT_OFF'), ('SON_OFF', 'SOUND_OFF'), ('SONS', 'SOUND_DIR'),
    ('MUET', 'MUTE'), ('OMBRE', 'SHADOW'), ('DEMARRAGE', 'STARTUP'), ('SURBRILLANCE', 'HIGHLIGHT'),
    ('CASE_CHIFFRE', 'INDICATOR_STYLE'), ('GROUPE', 'GROUP'), ('ETATS', 'STATUS'), ('NOM', 'NAME'), ('SON', 'SOUND'),
    ('MEMOIRE', 'MEMORY'), ('FOND', 'FILL'), ('CADRE', 'FRAME'), ('EXCLU', 'EXCLUSIVE'),
    ('BLEU_RM', 'RM_BLUE'), ('ROUGE', 'RED'), ('VERT', 'GREEN'), ('BLEU', 'BLUE'), ('AMBRE', 'AMBER'), ('JAUNE', 'YELLOW'),
    ('VIOLET', 'PURPLE'), ('ROSE', 'PINK'), ('BLANC', 'WHITE'), ('NOIR', 'BLACK'), ('ETEINT', 'OFF'), ('OUI', 'YES'),
]
def convert(s):
    s = s.replace('\\n', '\\n\x00')     # un \n ecrit dans une chaine Python : frontiere de mot
    s = re.sub(r'BLINK=HAUT', 'BLINK=ACTIVE', s)
    s = re.sub(r'BLINK=BAS', 'BLINK=INACTIVE', s)
    s = re.sub(r'BLINK=NON', 'BLINK=NO', s)
    s = re.sub(r'(SURBRILLANCE\s*=\s*)NON\b', r'\1NONE', s)
    s = re.sub(r'(DEMARRAGE\s*=\s*)DEFAUT\b', r'\1DEFAULT', s)
    # affichage NON d'une case d'etat (4e champ d'une ligne En = valeur, ...)
    s = re.sub(r'((?<![A-Za-z0-9_])E(?:[1-9]|1[0-2])\s*=\s*-?\d+\s*,[^,\n]*,[^,\n]*,\s*)NON\b', r'\1NONE', s)
    s = re.sub(r'(?<![A-Za-z0-9_])E([1-9]|1[0-2])(\s*=)', r'S\1\2', s)
    s = re.sub(r'\bVG(\d+)', r'GV\1', s)
    s = re.sub(r'(,\s*)DEFAUT\b(?=\s*(,|\\n|\n|$|"|\'))', r'\1DEFAULT', s)
    s = re.sub(r'\bAUCUN\b', 'NONE', s)
    for a, b in ORDERED:
        s = re.sub(r'\b%s\b' % a, b, s)
    s = re.sub(r'\bNON\b', 'NO', s)
    return s.replace('\x00', '')
if __name__ == '__main__':
    for p in sys.argv[1:]:
        t = open(p, encoding='utf-8').read()
        n = convert(t)
        if n != t:
            open(p, 'w', encoding='utf-8').write(n)
            print('converti', p)
