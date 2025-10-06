from pathlib import Path

path = Path('script.js')
text = path.read_text(encoding='utf-8')
text = text.replace('    }, 600);', '    }, 900);', 1)
path.write_text(text, encoding='utf-8')
