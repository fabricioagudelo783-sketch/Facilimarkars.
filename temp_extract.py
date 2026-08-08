import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path
p = Path('BRIEF DE MARCA FACILIMARKARS.docx')
with zipfile.ZipFile(p) as z:
    xml = z.read('word/document.xml')
root = ET.fromstring(xml)
ns = {'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
for para in root.findall('.//w:p', ns):
    texts = [node.text for node in para.findall('.//w:t', ns) if node.text]
    line = ''.join(texts).strip()
    if line:
        print(line)
