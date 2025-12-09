# EntregaTudo - Website HTML/CSS/JavaScript

Bem-vindo ao projeto **EntregaTudo**! Um website completo de uma empresa de entregas de diversos produtos, desenvolvido com HTML, CSS e JavaScript puro.

## 📁 Estrutura do Projeto

```
EntregaTudo-VSCode/
├── index.html                 # Página principal
├── css/
│   ├── style.css             # Estilos globais
│   ├── catalog.css           # Estilos do catálogo
│   └── forms.css             # Estilos dos formulários
├── js/
│   ├── main.js               # Funcionalidades gerais
│   ├── catalog.js            # Lógica do catálogo
│   └── delivery.js           # Cálculo de salário
├── pages/
│   ├── catalog.html          # Página de catálogo
│   ├── user-register.html    # Cadastro de cliente
│   └── delivery-register.html # Cadastro de entregador
└── README.md                 # Este arquivo
```

## 🎨 Características

### 1. **Homepage (index.html)**
- Hero section com call-to-action
- Seção de categorias de produtos
- Seção de features/benefícios
- CTA section para clientes e entregadores
- Footer completo

### 2. **Catálogo (pages/catalog.html)**
- 5 categorias de produtos (Tecnologia, Gastronomia, Moda, Livros, Casa)
- 10 produtos por categoria (50 produtos no total)
- Filtro por categoria
- Seleção de estado para cálculo de tempo de entrega
- Campo de endereço
- Carrinho de compras com localStorage
- Notificações de ação

### 3. **Cadastro de Cliente (pages/user-register.html)**
- Formulário com validação
- Campos: Nome, Email, Telefone, Endereço, Cidade, Estado, CEP
- Design responsivo
- Mensagem de sucesso

### 4. **Cadastro de Entregador (pages/delivery-register.html)**
- Formulário completo com validação
- Campos: Nome, CPF, Email, Telefone, Cidade, Estado
- Seleção de experiência, veículo e volume de entregas
- **Cálculo automático de salário mensal** baseado em:
  - Salário base do veículo
  - Multiplicador de experiência
  - Bônus por volume de entregas
- Exibição em tempo real da estimativa salarial

## 🚀 Como Usar

### 1. Abrir no Visual Studio Code
1. Abra o Visual Studio Code
2. Clique em `File > Open Folder`
3. Selecione a pasta `EntregaTudo-VSCode`

### 2. Executar o Projeto
- **Opção 1**: Usar a extensão "Live Server"
  - Instale a extensão "Live Server" no VS Code
  - Clique com botão direito em `index.html`
  - Selecione "Open with Live Server"

- **Opção 2**: Abrir diretamente no navegador
  - Clique com botão direito em `index.html`
  - Selecione "Open with" e escolha seu navegador

### 3. Navegar pelo Site
- **Homepage**: Visão geral da empresa
- **Catálogo**: Browse de produtos por categoria
- **Cadastro Cliente**: Criar conta como cliente
- **Cadastro Entregador**: Candidatar-se como entregador

## 💻 Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilos responsivos com Grid e Flexbox
- **JavaScript**: Funcionalidades interativas
- **LocalStorage**: Persistência de dados do carrinho

## 🎯 Funcionalidades JavaScript

### main.js
- Smooth scroll
- Animações ao fazer scroll
- Gerenciamento de carrinho
- Notificações
- Cálculo de tempo de entrega por estado
- Validação de formulários

### catalog.js
- Renderização dinâmica de produtos
- Filtro por categoria
- Adicionar/remover do carrinho
- Atualização de preço total

### delivery.js
- Cálculo de salário do entregador
- Atualização em tempo real
- Baseado em experiência, veículo e volume

## 📱 Responsividade

O site é totalmente responsivo e funciona em:
- 📱 Dispositivos móveis (320px+)
- 📱 Tablets (640px+)
- 💻 Desktops (1024px+)

## 🎨 Paleta de Cores

- **Primária**: `#6366F1` (Indigo)
- **Secundária**: `#EC4899` (Rosa)
- **Accent**: `#F59E0B` (Âmbar)
- **Dark**: `#0F172A` (Azul escuro)
- **Light**: `#F8FAFC` (Cinza claro)

## 📊 Dados de Produtos

Os produtos estão organizados em 5 categorias:

1. **Tecnologia** (📱): Eletrônicos e gadgets
2. **Gastronomia** (🍕): Comidas e bebidas
3. **Moda** (👕): Roupas e acessórios
4. **Livros** (📚): Livros e educação
5. **Casa** (🏠): Decoração e móveis

Cada categoria possui 10 produtos com preços variados.

## ⏱️ Tempo de Entrega por Estado

O sistema calcula automaticamente o tempo de entrega baseado no estado de destino, considerando que as entregas saem de **Brasília (DF)**:

- DF: 1 dia
- GO, MT, MS: 2-3 dias
- SP, RJ, MG, ES, PR, SC: 2-3 dias
- BA, PE, CE, RN, PB, AL, SE: 4-6 dias
- PA, AM, RO, AC, AP, RR, TO: 7-9 dias

## 💰 Cálculo de Salário do Entregador

**Fórmula**: `(Salário Base × Multiplicador de Experiência) + Bônus por Volume`

### Salário Base por Veículo:
- Bicicleta: R$ 1.800
- Bicicleta Elétrica: R$ 2.200
- Motocicleta: R$ 2.500
- Carro: R$ 3.000

### Multiplicador de Experiência:
- 0-6 meses: 1.0x
- 6-12 meses: 1.15x
- 1-2 anos: 1.25x
- 2-5 anos: 1.40x
- 5+ anos: 1.60x

### Bônus por Volume:
- 0-50 entregas: R$ 0
- 50-100 entregas: R$ 200
- 100-200 entregas: R$ 500
- 200+ entregas: R$ 1.000

## 🐛 Correções Implementadas

✅ **Overflow de Texto**: Adicionado `word-wrap: break-word` e `overflow-wrap: break-word` em todos os elementos de texto

✅ **Responsividade**: Grid e Flexbox ajustados para todos os tamanhos de tela

✅ **Acessibilidade**: Cores contrastantes, fontes legíveis, navegação clara

## 📝 Notas Importantes

1. **LocalStorage**: O carrinho é salvo no navegador e persiste entre sessões
2. **Formulários**: Os dados são validados antes do envio
3. **Cálculo de Salário**: Atualiza em tempo real conforme o usuário seleciona opções
4. **Imagens**: Usam emojis para simplicidade (podem ser substituídas por imagens reais)

## 🔧 Customização

### Adicionar Novo Produto
Edite `js/catalog.js` e adicione à array correspondente:
```javascript
{ id: 51, name: "Novo Produto", price: 99, icon: "🎯" }
```

### Mudar Cores
Edite as variáveis CSS em `css/style.css`:
```css
:root {
    --primary: #6366F1;
    --secondary: #EC4899;
    /* ... */
}
```

### Adicionar Nova Categoria
1. Adicione em `js/catalog.js`
2. Adicione botão em `pages/catalog.html`
3. Adicione função de filtro

## 📞 Suporte

Para dúvidas ou sugestões, entre em contato com a equipe de desenvolvimento.

---

**Desenvolvido com ❤️ para EntregaTudo**
