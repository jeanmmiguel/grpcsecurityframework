# gRPC Security Framework (PT/EN)

Site estático, sem build: `index.html`, `style.css`, `app.js`, `data.js`.
Baseado na dissertação de mestrado de Jean (PPGCC/UTFPR Campo Mourão).

## Editar conteúdo
Edite só o `data.js`. Cada item: `name`, `desc` (português) e `en: { name, desc }` (inglês; se faltar, aparece o português).
Exemplo de CVE novo (dentro de `children` de "CVEs"):

    { "name": "CVE-2025-0000", "type": "cve",
      "desc": "Descrição em português.",
      "cve": { "cvss": 7.5, "vector": "CVSS:3.1/…", "affected": "gRPC X", "status": "catalogado" },
      "links": [{ "label": "NVD", "url": "https://nvd.nist.gov/vuln/detail/CVE-2025-0000" }],
      "en": { "desc": "English description." } }

Alternativa: botão «✎ Editar» no site → «Dados → Exportar» → substitua o `data.js`.

## Publicar (GitHub Pages)
1. Crie um repositório público no GitHub e envie estes 5 arquivos para a raiz.
2. Settings → Pages → Deploy from a branch → `main` / `(root)`.
3. Em Pages → Custom domain, informe `grpcsecurityframework.com` e marque Enforce HTTPS.
4. No registrador do domínio, crie 4 registros A para `@` (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) e um CNAME `www` → `SEU-USUARIO.github.io`.
5. Aguarde a propagação do DNS (minutos a horas).
Link direto por idioma: `/#pt` e `/#en`.
