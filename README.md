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

