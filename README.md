# Portal de Projetos Power BI

Portal com dez desafios educacionais de Power BI em empresas e órgãos públicos fictícios.

O portal usa React, Vite e Motion. A interface combina uma abertura editorial,
animações orgânicas, paralaxe e hero sections próprias para cada projeto.

## Conteúdo

- acesso aos sites e bases de cada projeto;
- roteiro único para o aluno;
- formulário de preparação e envio da entrega;
- biblioteca com 61 materiais de apoio categorizados;
- 40 fundos de dashboard em 1920 × 1080, quatro por projeto;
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

Os kits Espelho da Cidade e Sala de Situação Fiscal são páginas do próprio
portal. O build inclui os roteiros do aluno e os arquivos ZIP das bases brutas
verificadas em `artifacts/`.
