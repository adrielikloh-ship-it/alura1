# Monalisa Interativa - p5.js

Projeto educativo que implementa uma versão interativa da famosa pintura "Monalisa" de Leonardo da Vinci utilizando a biblioteca p5.js.

## 🎨 Características

- **Olhos Interativos**: Os olhos da Monalisa acompanham o movimento do cursor do mouse
- **Cores Autênticas**: Utiliza a paleta de cores original da obra-prima
- **Design Responsivo**: Adapta-se a diferentes tamanhos de tela
- **Animação Suave**: Movimento fluido dos olhos seguindo o mouse

## 🎯 Como Funciona

### Algoritmo de Rastreamento dos Olhos

O código calcula a direção e distância entre o cursor do mouse e os olhos:

```javascript
let dx = p.mouseX - x;
let dy = p.mouseY - y;
let angle = p.atan2(dy, dx);
let distance = p.min(p.dist(x, y, p.mouseX, p.mouseY), 15);
```

A pupila então se move nessa direção:

```javascript
let pupilX = x + p.cos(angle) * distance * 0.4;
let pupilY = y + p.sin(angle) * distance * 0.4;
```

## 📁 Estrutura de Arquivos

```
.
├── index.html      # Estrutura HTML e referências
├── style.css       # Estilos e layout
├── sketch.js       # Lógica p5.js
└── README.md       # Documentação
```

## 🚀 Como Usar

1. Clone ou faça download do repositório
2. Abra o arquivo `index.html` em um navegador web
3. Mova o mouse sobre a tela e observe os olhos da Monalisa acompanharem seu cursor

## 🎨 Paleta de Cores

As cores foram inspiradas na obra original:

- **Pele**: #DBAC8C (219, 180, 140)
- **Cabelo**: #463216 (70, 50, 30)
- **Olhos**: #1E140A (30, 20, 10)
- **Lábios**: #C86450 (200, 100, 80)
- **Fundo**: #A08256 (160, 130, 90)

## 🔧 Requisitos

- Navegador web moderno com suporte a HTML5 Canvas
- Conexão com internet (para carregar p5.js via CDN)

## 📚 Recursos Utilizados

- [p5.js](https://p5js.org/) - Biblioteca JavaScript para criatividade
- [Documentação p5.js](https://p5js.org/reference/)

## 💡 Possíveis Extensões

- Adicionar piscar de olhos automático
- Implementar expressões faciais dinâmicas
- Adicionar animações ao sorriso
- Permitir controle de cores via interface
- Adicionar sons/música de fundo

## 📝 Autor

Projeto educativo desenvolvido com p5.js.

## 📄 Licença

Este projeto é livre para uso educacional e pessoal.
