🚀 GalaxyTours - Turismo Espacial Responsivo
Este projeto surgiu de uma necessidade real da GalaxyTours: o site precisava parar de "quebrar" nos celulares. Como a maioria dos nossos clientes tenta comprar passagens pelo smartphone, o foco total aqui foi ajustar o layout usando CSS para que a experiência fique boa em qualquer tela.

🛠️ Tecnologias Utilizadas
HTML5 – Estrutura semântica para listar os destinos espaciais.

CSS3 – Uso pesado de Grid e Flexbox, além das Media Queries para a responsividade.

JavaScript – Arquitetura base para o controle do sistema.

📁 Estrutura do Projeto
Organizei os arquivos seguindo um padrão profissional, separando o que é estilo, lógica e imagens:

Plaintext
/
├── index.html
└── src/
    ├── styles - Estilos e regras de responsividade
    ├── scripts - Lógica de controle do sistema
    └── images - Ícones e assets visuais
🚀 Funcionalidades Implementadas
Responsividade Adaptativa: O layout foi desenhado para mudar conforme a tela. Em desktop, temos 3 colunas. No tablet, o grid se ajusta para 2 colunas. No celular, empilhamos tudo em 1 única coluna.

Ajuste de Header: No mobile, o cabeçalho perde aquele alinhamento lateral e assume uma estrutura vertical centralizada, ganhando mais espaço e legibilidade.

Limpeza Visual: Apliquei um display: none em elementos que não faziam sentido no celular (como a dica de atalho de teclado), focando apenas no que é essencial para o usuário móvel.

Grid Inteligente: Usei propriedades de CSS Grid para garantir que os cards de pacotes de viagem ocupem o espaço de forma automática e organizada, sem deformar em telas menores.

👨‍💻 Autor
Mateus Lopes
https://github.com/Mateus-lopes-ferreira