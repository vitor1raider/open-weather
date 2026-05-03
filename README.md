# 🌦 Previsão do tempo - Open Weather API
Aplicação web de previsão do tempo desenvolvida com React, consumindo a API da OpenWeather. Permite buscar cidades e visualizar informações como temperatura, clima e condições atmosféricas em tempo real.

<img width="1095" height="680" alt="image" src="https://github.com/user-attachments/assets/b8aa5321-d869-47b7-bb33-ca365dfe133c" />

## 🛠️ Funcionalidades
- Buscar clima por cidade
- Exibir temperatura atual
- Mostrar condições climáticas
- Interface responsiva

## 🚀 Tecnologias utilizadas
- React
- TypeScript
- Tailwind CSS

## ⚙️ Como rodar o projeto
### 1. Clone o repositório
```bash
git clone https://github.com/vitor1raider/open-weather.git
```

### 2. Acesse a pasta
```bash
cd open-weather
```

### 3. Instale as dependências
```bash
npm install
```

### 4. Configure as variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto e adicione:
```bash
REACT_APP_API_KEY="sua_chave_aqui"
```
Você pode usar o `.env.example` como base.

### 5. Rode o projeto
```bash
npm start
```

## 🔐 Variáveis de ambiente
| Variável            | Descrição                     |
|--------------------|------------------------------|
| REACT_APP_API_KEY  | Chave da API OpenWeather     |