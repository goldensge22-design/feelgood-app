import sys,zipfile
import copy
from pathlib import Path
from lxml import etree
source=Path(sys.argv[1]);target=Path(sys.argv[2]);font=sys.argv[3]
ns={'a':'http://schemas.openxmlformats.org/drawingml/2006/main'}
with zipfile.ZipFile(source) as z,zipfile.ZipFile(target,'w',zipfile.ZIP_DEFLATED) as out:
    for item in z.infolist():
        data=z.read(item.filename)
        if item.filename.startswith('ppt/') and item.filename.endswith('.xml'):
            tree=etree.fromstring(data)
            for paragraph in tree.xpath('//a:p',namespaces=ns):
                props=paragraph.find('{'+ns['a']+'}pPr')
                if props is None:
                    props=etree.Element('{'+ns['a']+'}pPr');paragraph.insert(0,props)
                props.set('latinLnBrk','0');props.set('eaLnBrk','0');props.set('hangingPunct','1')
                full=''.join(paragraph.xpath('./a:r/a:t/text()',namespaces=ns))
                line_fixes={'어떤 방식으로 과제에 접근했나?':['어떤 방식으로','과제에 접근했나?'],'실제 경험과는 어떻게 연결되나?':['실제 경험과는','어떻게 연결되나?'],'완료 여부·상담 시간·추가 유용성':['완료 여부·상담 시간','추가 유용성']}
                if font=='Malgun Gothic' and full in line_fixes:
                    runs=paragraph.findall('{'+ns['a']+'}r')
                    if len(runs)==1:
                        run=runs[0];run.find('{'+ns['a']+'}t').text=line_fixes[full][0]
                        insert_at=list(paragraph).index(run)+1
                        for line in line_fixes[full][1:]:
                            paragraph.insert(insert_at,etree.Element('{'+ns['a']+'}br'));insert_at+=1
                            newrun=copy.deepcopy(run);newrun.find('{'+ns['a']+'}t').text=line
                            paragraph.insert(insert_at,newrun);insert_at+=1
            for node in tree.xpath('//a:latin | //a:ea | //a:cs',namespaces=ns):node.set('typeface',font)
            for run in tree.xpath('//a:rPr | //a:defRPr | //a:endParaRPr',namespaces=ns):
                for tag in ['latin','ea','cs']:
                    node=run.find('{'+ns['a']+'}'+tag)
                    if node is None:node=etree.SubElement(run,'{'+ns['a']+'}'+tag)
                    node.set('typeface',font)
            data=etree.tostring(tree,xml_declaration=True,encoding='UTF-8',standalone=True)
        out.writestr(item,data)
print('Explicit native fonts saved:',font)
