# Carta para Mãe

Uma carta interativa em formato de caderno de memórias, feita com carinho em português.

## Rodando no Homelab (Docker)

```bash
git clone <url-do-seu-repositorio>
cd carta-para-mae
docker compose up -d
```

O site ficará disponível na porta **1112** (`http://<ip-do-homelab>:1112`).

## Personalizando o texto e as fotos

* **Texto e legendas:** edite [`site/js/carta.js`](site/js/carta.js), onde toda a carta, títulos, data, assinatura e legendas das fotos ficam organizados em um único objeto `CARTA`.
* **Fotos:** ficam em [`site/img/`](site/img/). Basta trocar os arquivos ou ajustar os caminhos em `site/js/carta.js`.
