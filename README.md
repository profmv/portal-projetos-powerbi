# Portal de Projetos Power BI

Landing page centralizadora dos oito desafios educacionais de Power BI.

O portal usa React, Vite e Motion. A interface combina uma abertura editorial,
animações orgânicas, paralaxe e hero sections próprias para cada projeto.

## Conteúdo

- acesso aos sites e bases de cada empresa fictícia;
- roteiro único para o aluno;
- formulário de preparação e envio da entrega;
- biblioteca com 61 materiais de apoio categorizados;
- 32 fundos de dashboard em 1920 × 1080, quatro por projeto;
- arquivos ZIP com os templates de cada identidade visual.

O formulário trabalha com um link compartilhável do `.pbix`, pois o GitHub
Pages é um site estático e não recebe arquivos diretamente.

## Atualizar templates

```powershell
python tools/generate_templates.py
```

## Desenvolver e publicar

```powershell
npm install
npm run dev
npm run build
```

O build para o GitHub Pages é gerado em `docs/`.
