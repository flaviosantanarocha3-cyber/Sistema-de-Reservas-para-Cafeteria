
# Café Aroma — Cafeteria Artesanal

Site institucional e página de experiência para a cafeteria artesanal **Café Aroma**, com apresentação da marca, carrossel de cafés especiais, mapa de localização e modal de reserva de mesa integrado a banco de dados.

![alt text](<pagina 1-comprimida.png>)

## Tecnologias Utilizadas

* **HTML5:** Estrutura semântica em múltiplas páginas (`index.html` como entrada e `cafe-aroma.html` com a experiência completa), com marcações de SEO e Open Graph.
* **CSS3:** Estilização modular dividida por responsabilidade (`css/geral.css`, `css/header.css`, `css/hero.css`, `css/section.css`, `css/modal.css`, `css/footer.css` e `css/responsive.css`) e animações via `@keyframes`.
* **JavaScript (ES6+ / Fetch API):** Controle de carrossel, animações de rolagem, abertura/fechamento de modal, manipulação do DOM e envio assíncrono (`async/await` + `fetch`) dos dados de reserva.
* **Vercel:** Hospedagem do front-end e execução da rota serverless `/api/reserva`.

## Bibliotecas e Recursos Externos

* **Swiper.js (v11):** Carrossel responsivo (`slidesPerView`, `breakpoints`, `loop`, paginação e setas de navegação) para os cards de cafés especiais em `cafe-aroma.html`.
* **AOS — Animate On Scroll (v2.3.1):** Animações disparadas conforme a rolagem da página em seções, textos e destaques.
* **MicroModal:** Gerenciamento do modal de reserva (`#modal-reserva`) acionado por `data-micromodal-trigger` e `data-micromodal-close`.
* **Google Fonts:** Tipografia editorial e de interface com **Playfair Display** e **Inter**.
* **OpenStreetMap:** Mapa interativo incorporado via `<iframe>` na seção de localização.

## Integração e Banco de Dados

O formulário de reserva (`#form-reserva`) captura os dados preenchidos no modal e envia uma requisição `POST` em `JSON` para o endpoint **`/api/reserva`**, responsável por gravar os registros no **Baserow**:

* **Endpoint:** `/api/reserva` (método `POST`, `Content-Type: application/json`)
* **Banco de dados:** **Baserow** (acessado pela rota da API no servidor/serverless)
* **Campos enviados no payload:**
  * `Nome` (`#reserva-nome`)
  * `Telefone` (`#reserva-telefone`)
  * `Data Reserva` (`#reserva-data`)
  * *(Demais campos do formulário, como horário, quantidade de pessoas e observação, podem ser incluídos no `JSON.stringify` conforme os campos configurados na tabela do Baserow)*

## Estrutura de Arquivos

```text
├── index.html          # Página inicial de apresentação / entrada
├── cafe-aroma.html     # Página principal com história, carrossel, mapa e modal
├── script.js           # Inicialização de Swiper, AOS, MicroModal e envio ao /api/reserva
├── css/                # Folhas de estilo modulares do projeto
└── assets/             # Imagens e ícones do site