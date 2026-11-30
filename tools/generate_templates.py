"""Gera fundos 16:9 de Power BI para todos os projetos do portal."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets" / "projects"
OUT = ROOT / "templates"
W, H = 1920, 1080

PROJECTS = [
    {"slug":"horizonte", "name":"Horizonte Hotéis", "logo":None,
     "colors":["#0D3B66","#2A9D8F","#F4D35E","#F7F3E8"]},
    {"slug":"estrela", "name":"Estrela do Sul", "logo":"estrela-logo.png",
     "colors":["#0E2C3D","#159A9C","#E7B54A","#F2F7F7"]},
    {"slug":"serra", "name":"Mineração Serra Vermelha", "logo":"serra-logo.png",
     "colors":["#1B1412","#9D2E3A","#C96A48","#F2E8DF"]},
    {"slug":"cesta", "name":"Supermercados Cesta Farta", "logo":"cesta-logo.png",
     "colors":["#8338EC","#FF006E","#FB5607","#FFBE0B"]},
    {"slug":"vivence", "name":"Clínicas Vivence", "logo":"vivence-logo.png",
     "colors":["#063F4B","#18B9B1","#B7E35D","#F7FCFA"]},
    {"slug":"acredits", "name":"Acredits Financeira", "logo":"acredits-logo.png",
     "colors":["#10111A","#171B35","#FFD166","#F8F4ED"]},
    {"slug":"alianca", "name":"Aliança Gleba Palhano F.C.", "logo":"alianca-logo.png",
     "colors":["#004E98","#3A6EA5","#FF6700","#EBEBEB"]},
    {"slug":"moinhos", "name":"Moinhos de Ouro", "logo":"moinhos-logo.png",
     "colors":["#231F20","#8C6A22","#D4AF37","#F6F0DF"]},
    {"slug":"espelho-da-cidade", "name":"Espelho da Cidade", "logo":None, "mark":"EC",
     "colors":["#143B40","#287C74","#EAB768","#E1EEEA"]},
    {"slug":"sala-situacao-fiscal", "name":"Sala de Situação Fiscal", "logo":None, "mark":"SF",
     "colors":["#23363E","#456C57","#DEA85E","#E7EEE8"]},
]

FONT_REG = Path("C:/Windows/Fonts/arial.ttf")
FONT_BOLD = Path("C:/Windows/Fonts/arialbd.ttf")

def font(size, bold=False):
    path = FONT_BOLD if bold else FONT_REG
    return ImageFont.truetype(str(path), size) if path.exists() else ImageFont.load_default()

def rgb(value):
    value=value.lstrip('#')
    return tuple(int(value[i:i+2],16) for i in (0,2,4))

def rgba(value, alpha=255):
    return (*rgb(value), alpha)

def luminance(value):
    r,g,b=rgb(value)
    return .2126*r+.7152*g+.0722*b

def mix(a,b,t):
    x,y=rgb(a),rgb(b)
    return tuple(round(x[i]*(1-t)+y[i]*t) for i in range(3))

def round_rect(img, box, fill, radius=24, outline=None, width=1, shadow=True):
    if shadow:
        layer=Image.new('RGBA',img.size,(0,0,0,0)); d=ImageDraw.Draw(layer)
        sb=(box[0]+8,box[1]+10,box[2]+8,box[3]+10)
        d.rounded_rectangle(sb,radius=radius,fill=(0,0,0,42))
        img.alpha_composite(layer.filter(ImageFilter.GaussianBlur(10)))
    ImageDraw.Draw(img).rounded_rectangle(box,radius=radius,fill=fill,outline=outline,width=width)

def label(img, xy, text, size=24, color=(255,255,255), bold=False, anchor=None):
    ImageDraw.Draw(img).text(xy,text,font=font(size,bold),fill=color,anchor=anchor)

def logo_for(project, max_size=(190,100)):
    if project['logo']:
        im=Image.open(ASSETS/project['logo']).convert('RGBA')
    elif project.get('mark'):
        im=Image.new('RGBA',(122,100),(0,0,0,0))
        d=ImageDraw.Draw(im)
        d.rounded_rectangle((16,9,106,91),radius=20,fill=rgba(project['colors'][2]))
        d.text((61,51),project['mark'],font=font(40,True),fill=rgba(project['colors'][0]),anchor='mm')
    else:
        im=Image.new('RGBA',(260,150),(0,0,0,0)); d=ImageDraw.Draw(im)
        d.rounded_rectangle((15,15,135,135),radius=28,fill=rgba(project['colors'][1]))
        d.text((75,75),'H',font=font(74,True),fill='white',anchor='mm')
        d.text((150,52),'HORIZONTE',font=font(21,True),fill=rgba(project['colors'][0]))
        d.text((150,83),'HOTÉIS',font=font(18),fill=rgba(project['colors'][1]))
    im.thumbnail(max_size,Image.Resampling.LANCZOS)
    return im

def header(img, project, title, dark, accent):
    d=ImageDraw.Draw(img)
    d.rounded_rectangle((46,34,W-46,126),radius=24,fill=dark)
    d.rounded_rectangle((46,34,58,126),radius=6,fill=accent)
    label(img,(88,63),project['name'].upper(),20,(255,255,255),True)
    label(img,(88,94),title,17,(220,226,233))
    logo=logo_for(project)
    x=W-78-logo.width; y=80-logo.height//2
    img.alpha_composite(logo,(x,y))

def block(img,box,title,dark_text,accent,surface,subtitle=None):
    round_rect(img,box,surface,22)
    label(img,(box[0]+24,box[1]+22),title.upper(),16,dark_text,True)
    if subtitle: label(img,(box[0]+24,box[1]+48),subtitle,13,mix('#657080','#FFFFFF',.05))
    ImageDraw.Draw(img).rounded_rectangle((box[0]+24,box[3]-17,box[0]+92,box[3]-11),radius=3,fill=accent)

def generate(project,variant):
    c0,c1,c2,c3=project['colors']
    dark=rgba(c0); secondary=rgba(c1); accent=rgba(c2)
    light_bg=mix(c3,'#FFFFFF',.32) if luminance(c3)>130 else mix(c3,'#FFFFFF',.88)
    surface=(255,255,255,244)
    text=rgb(c0) if luminance(c0)<150 else (28,37,48)
    img=Image.new('RGBA',(W,H),(*light_bg,255))
    d=ImageDraw.Draw(img)
    for y in range(0,H,80):
        d.line((0,y,W,y),fill=(*mix(c3,'#FFFFFF',.18),75),width=1)
    titles={'executivo':'Visão executiva','analitico':'Análise e diagnóstico','narrativa':'Narrativa de decisão','detalhamento':'Detalhamento operacional'}
    header(img,project,titles[variant],dark,accent)

    if variant=='executivo':
        x0=46; y0=154; gap=18; card_w=(W-92-gap*4)//5
        for i,t in enumerate(['KPI 01','KPI 02','KPI 03','KPI 04','KPI 05']):
            x=x0+i*(card_w+gap); block(img,(x,y0,x+card_w,y0+150),t,text,accent,surface,'Indicador principal')
        block(img,(46,326,1235,1018),'Tendência principal',text,accent,surface,'Evolução no período')
        block(img,(1253,326,1874,653),'Composição',text,secondary,surface,'Participação por categoria')
        block(img,(1253,671,1874,1018),'Destaques',text,accent,surface,'Ranking e alertas')
    elif variant=='analitico':
        round_rect(img,(46,154,310,1018),dark,22)
        label(img,(78,190),'FILTROS',17,(255,255,255),True)
        for i,t in enumerate(['Período','Unidade / área','Categoria','Status','Comparação']):
            y=244+i*106
            d.rounded_rectangle((72,y,284,y+72),radius=14,fill=(255,255,255,26),outline=(255,255,255,50))
            label(img,(90,y+19),t,14,(230,235,241)); label(img,(264,y+36),'⌄',18,accent,anchor='mm')
        block(img,(330,154,1100,568),'Análise principal',text,accent,surface,'Distribuição e comparação')
        block(img,(1118,154,1874,568),'Evolução',text,secondary,surface,'Tendência por período')
        block(img,(330,586,875,1018),'Segmentação',text,secondary,surface,'Categorias e participação')
        block(img,(893,586,1437,1018),'Correlação',text,accent,surface,'Relação entre indicadores')
        block(img,(1455,586,1874,1018),'Insights',text,accent,surface,'Achados e recomendações')
    elif variant=='narrativa':
        round_rect(img,(46,154,620,1018),dark,24)
        label(img,(88,210),'MÉTRICA-CHAVE',17,accent,True)
        label(img,(88,270),'00,0%',74,(255,255,255),True)
        label(img,(88,365),'Contexto do resultado',21,(225,231,238))
        d.rounded_rectangle((88,430,572,695),radius=20,fill=(255,255,255,18),outline=(255,255,255,45))
        label(img,(118,465),'INSIGHT EXECUTIVO',15,accent,True)
        label(img,(118,515),'Espaço para explicar',24,(255,255,255),True)
        label(img,(118,551),'causa, impacto e ação.',24,(255,255,255),True)
        label(img,(88,938),'FONTE · PERÍODO · ATUALIZAÇÃO',13,(185,198,211))
        block(img,(640,154,1874,660),'História no tempo',text,accent,surface,'Tendência com eventos e anotações')
        block(img,(640,678,1036,1018),'Antes',text,secondary,surface,'Ponto de partida')
        block(img,(1055,678,1451,1018),'Agora',text,accent,surface,'Situação atual')
        block(img,(1470,678,1874,1018),'Próxima ação',text,secondary,surface,'Recomendação')
    else:
        for i,t in enumerate(['Período','Unidade','Categoria','Status']):
            x=46+i*290; round_rect(img,(x,154,x+272,226),surface,16)
            label(img,(x+20,180),t,14,text,True); label(img,(x+247,190),'⌄',16,secondary,anchor='mm')
        round_rect(img,(1224,154,1874,226),secondary,16)
        label(img,(1250,180),'CONTEXTO SELECIONADO',14,(255,255,255),True)
        block(img,(46,248,1280,1018),'Tabela detalhada',text,accent,surface,'Registros, variação e classificação')
        block(img,(1298,248,1874,476),'Resumo',text,secondary,surface,'Indicadores do recorte')
        block(img,(1298,494,1874,746),'Distribuição',text,accent,surface,'Faixas e categorias')
        block(img,(1298,764,1874,1018),'Observações',text,secondary,surface,'Alertas e ações')
    return img.convert('RGB')

def main():
    variants=['executivo','analitico','narrativa','detalhamento']
    all_files=[]
    for project in PROJECTS:
        folder=OUT/project['slug']; folder.mkdir(parents=True,exist_ok=True)
        project_files=[]
        for variant in variants:
            path=folder/f"{project['slug']}-{variant}-1920x1080.png"
            generate(project,variant).save(path,'PNG',optimize=True)
            project_files.append(path); all_files.append(path)
        with ZipFile(OUT/f"templates-{project['slug']}.zip",'w',ZIP_DEFLATED) as z:
            for path in project_files: z.write(path,path.name)
    with ZipFile(OUT/'templates-todos-os-projetos.zip','w',ZIP_DEFLATED) as z:
        for path in all_files: z.write(path,f"{path.parent.name}/{path.name}")
    print(f"{len(all_files)} templates gerados em {OUT}")

if __name__=='__main__': main()
