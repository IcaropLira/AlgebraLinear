# Álgebra Linear I · 3º estágio

Material de estudo interativo para o 3º estágio de Álgebra Linear I (aulas 20 a 27): transformações lineares, núcleo e imagem, matrizes de transformações, autovalores, diagonalização e polinômio minimal.

**Criado por Ícaro Pinto Lira.**

## O que tem no site

| Seção | Conteúdo |
| --- | --- |
| **Mapa** | Mapa mental com 37 conceitos. Cada conceito abre uma página com mini mapa, definição, animação interativa, propriedades, passo a passo, exemplo do professor, teste rápido, vídeos do professor e da professora e as questões de prova em que ele caiu. |
| **Apostila** | Todo o texto de estudo, aula por aula, com os exemplos do professor, receitas de prova e exercícios com gabarito. |
| **Quadro** | As 8 aulas lado a lado com os exemplos em post-its, mapas mentais e o roteiro "diagonaliza ou não?". |
| **Treino** | Calculadora de autovalores e diagonalização, visualizador 2D, flashcards, quiz, passo a passo e o jogo "linear ou não?". |
| **Revisão** | Aula de revisão de 15/12/2026 com a folha no estilo das provas (PDF), resolução comentada passo a passo com abas de outros métodos, as anotações do professor, vídeos do professor e da professora por questão, ranking das provas mais parecidas e dois simulados com gabarito. |
| **Mapa mental da revisão** | Roteiro do que fazer em cada tipo de questão da revisão (injetora, sobrejetora, isomorfismo, bases do núcleo e da imagem, T⁻¹, [T]^β_γ, T ∘ T e base de autovetores), com passo a passo, atalhos, exemplo e links. |
| **Listas** | Listas 5, 6 e 7 completas (60 questões, 135 itens) com a folha em PDF, o gabarito e cada item resolvido passo a passo, com o jeito do professor e outros métodos. Inclui "As melhores da lista": as questões mais parecidas com a aula de revisão, em ranking e separadas por item da revisão. |
| **Slides** | Slides das videoaulas do professor (aulas 20 a 27) transcritos, com link para o trecho de cada um no vídeo. |
| **Provas** | 14 provas do 3º estágio, de 2023.2 a 2026.1, com a folha original, as questões destacadas e a resolução passo a passo comentada, além de um simulado inédito. |

Tem vários temas de cor (claro, escuro, papel, quadro-negro e alto contraste) e funciona no celular.

## Rodar localmente

É um site estático: não precisa instalar nada nem compilar.

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

## Publicar no Vercel

1. Em [vercel.com/new](https://vercel.com/new), importe este repositório.
2. Framework Preset: **Other**. Deixe Build Command e Output Directory vazios (a raiz do repositório é o site).
3. Clique em **Deploy**.

Cada push na branch `main` publica uma nova versão.

## Estrutura

```
index.html      página principal (mapa, páginas dos conceitos e navegação)
views.css       estilos da apostila, quadro, treino e provas
data.js         conceitos do mapa (texto, passos, exemplos do professor)
extra.js        definições, propriedades, testes rápidos e vídeos de cada conceito
viz.js          animações e visualizações interativas
calc.js         calculadora de autovalores com frações exatas
views.js        apostila, quadro, treino e provas
typeset.js      índices e expoentes (ex.: [T]^α_β, v1, (t − λ1)^l1) formatados em toda a página
apostila.js     texto da apostila
treino.js       flashcards, quiz e passo a passo
provas.js       provas de 2025.2 com resolução comentada
provas2.js      provas de 2023.2, 2024.1, 2024.2, 2025.1 e 2026.1
revisao.js      aula de revisão, simulados e vídeos do professor
provas/         imagens das folhas de prova
revisao/        folhas da revisão e dos simulados (PDF e imagens)
listas.js       listas 5, 6 e 7 com resolução comentada
listas/         folhas das listas (PDF e imagens)
slides.js       slides das aulas 20 a 27 transcritos
roteiro.js      mapa mental da revisão
```

## Créditos

- Vídeos de apoio: playlist [Álgebra Linear](https://www.youtube.com/playlist?list=PLmtT_GZAQdt-9QNWJw1vzJldnuyGmdidq) no YouTube.
- Exemplos e notação seguem as videoaulas do 3º estágio de Álgebra Linear I (UFCG).
