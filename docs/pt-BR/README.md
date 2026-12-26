<p align="center"><strong>Idioma:</strong> <a href="../../README.md">English</a> | <a href="README.md">Português (Brasil)</a></p>

# Workbench for Codex

**45 agentes, 110 skills, 35 comandos e 6 hooks para o OpenAI Codex.**

O Codex já escreve código. Este pacote dá a ele bons hábitos de trabalho: combinar o que fazer, provar a causa, testar a mudança, duvidar do resultado e parar antes de causar estrago.

**Quer só uma parte?** Copie uma única pasta, como [`skills/test-the-tests`](../../skills/test-the-tests), para `~/.agents/skills`. Não precisa do instalador.

> As instruções dentro das skills estão em inglês. Você pode conversar com o Codex em português.

## 🚀 Instalar

Você precisa do Codex, do [Git](https://git-scm.com) e do [Node.js](https://nodejs.org) 20 ou mais novo.

```
git clone https://github.com/Arthur4128/workbench-for-codex.git
cd workbench-for-codex
node install.mjs --dry-run
node install.mjs
```

O `--dry-run` só mostra o que seria feito. Depois reinicie o Codex. Ele pede que você revise os hooks antes de usar.

- Sem hooks: `node install.mjs --no-hooks`
- Remover: `node install.mjs --uninstall`. O que você alterou fica.

## 💬 Usar

```
$go-onboard
$go-fix O total sai errado quando o carrinho tem desconto
$go-review
Peça ao agente skeptic para conferir se isso está mesmo resolvido
```

## 📦 O que tem dentro

| Pasta | O que é |
|---|---|
| `agents/` | 45 especialistas que trabalham separados e trazem a resposta |
| `skills/` | 110 maneiras de fazer um trabalho, 30 delas avançadas e com código |
| `commands/` | 35 trabalhos completos, chamados com `$go-...` |
| `hooks/` | 6 verificações automáticas |

Veja tudo no [catálogo](../../CATALOGUE.md).

## ⚠️ O que foi testado

Os hooks com mensagens simuladas, o instalador em pastas temporárias e os exemplos de código em JavaScript e SQL. Ainda **não** foi feita uma sessão real dentro do Codex nem uma comparação com e sem o pacote.

Os hooks são uma rede de segurança contra enganos, não uma barreira completa. Mantenha as permissões do próprio Codex ligadas.

## 📄 Licença

[MIT](../../LICENSE). Feito por [Arthur4128](https://github.com/Arthur4128). Sem ligação com a OpenAI.
